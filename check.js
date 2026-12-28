// Run: node check.js  (syntax + calculation tests)
const code=require("fs").readFileSync(__dirname+"/app.js","utf8").replace(/if\("serviceWorker".*$/m,"");
const el=()=>({value:"",classList:{contains:()=>false},dataset:{}});
global.document={querySelector:el,addEventListener(){},documentElement:{},fonts:{}};
global.localStorage={getItem:()=>null,setItem(){}};global.window={};
eval(code+';const bad=selfTest();if(bad.length){console.error("FAILED",bad);process.exit(1)}console.log("All checks passed")');
