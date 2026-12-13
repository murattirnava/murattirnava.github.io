package com.murattirnava.marea;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.HapticFeedbackConstants;
import android.webkit.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

// No INTERNET or storage permission. Only packaged resources can reach this origin.
public final class GameActivity extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private static final int EXPORT=17, IMPORT=18;
    private WebView game;
    private byte[] export;
    private ValueCallback<Uri[]> pick;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        game=new WebView(this);
        setContentView(game);
        WebSettings settings=game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        game.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                Uri u=r.getUrl();
                String path=u.getPath();
                if("https".equals(u.getScheme()) && HOST.equals(u.getAuthority()) && path!=null &&
                  !path.contains("..") && path.matches("/(mobile|assets|preview)/[a-zA-Z0-9_./-]+")){
                    String ext=path.substring(path.lastIndexOf('.')+1).toLowerCase(Locale.ROOT);
                    String mime=MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                    switch(ext){
                      case "js": mime="application/javascript";break;
                      case "woff2": mime="font/woff2";break;
                      case "webmanifest": mime="application/manifest+json";break;
                      case "webp": mime="image/webp";break;
                      case "svg": mime="image/svg+xml";break;
                    }
                    try {return new WebResourceResponse(mime,"UTF-8",getAssets().open(path.substring(1)));}
                    catch(IOException ignored){}
                }
                return new WebResourceResponse("text/plain","UTF-8",404,"Missing",null,null);
            }
        });
        game.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> result,FileChooserParams p){
                if(pick!=null)pick.onReceiveValue(null);
                pick=result;
                startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json"),IMPORT);
                return true;
            }
        });
        game.addJavascriptInterface(new LocalGame(),"MareaAndroid");
        game.loadUrl("https://"+HOST+"/mobile/index.html");
    }
    public final class LocalGame {
        @JavascriptInterface public void pulse(){
            game.post(()->game.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY));
        }
        @JavascriptInterface public void backup(String data){
            if(data==null || data.length()>2000000)return;
            game.post(()->{
                if(export!=null)return;
                export=data.getBytes(StandardCharsets.UTF_8);
                Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/json")
                    .addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE,"Marea.json");
                startActivityForResult(i,EXPORT);
            });
        }
    }
    @Override protected void onActivityResult(int code,int result,Intent i){
        super.onActivityResult(code,result,i);
        Uri uri=(result==RESULT_OK && i!=null)?i.getData():null;
        if(code==IMPORT && pick!=null){
            pick.onReceiveValue(uri==null?null:new Uri[]{uri});
            pick=null;
        }
        if(code==EXPORT){
            if(uri!=null && export!=null){
                try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
                    if(out==null)throw new IOException();
                    out.write(export);
                }catch(IOException | SecurityException e){
                    android.widget.Toast.makeText(this,"Dosya kaydedilemedi",android.widget.Toast.LENGTH_LONG).show();
                }
            }
            export=null;
        }
    }
    @Override public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus);
        if(focus)game.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|
            View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION);
    }
    @Override protected void onPause(){
        game.evaluateJavascript("window.dispatchEvent(new Event('pagehide'))",null);
        game.onPause();
        super.onPause();
    }
    @Override protected void onResume(){super.onResume();game.onResume();}
    @Override public void onBackPressed(){
        game.evaluateJavascript("window.mareaBack?.()",(v)->{if(!"true".equals(v))moveTaskToBack(true);});
    }
    @Override protected void onDestroy(){
        if(pick!=null)pick.onReceiveValue(null);
        game.destroy();
        super.onDestroy();
    }
}
