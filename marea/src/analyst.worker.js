import {advice} from './revenue.js'
self.onmessage=({data:{s,days}})=>self.postMessage(advice(s,days))
