importScripts('pyodide.js')
async function boot(){
 const py=await loadPyodide({indexURL:new URL('./',self.location.href).href})
 py.runPython("import json,sys,math\ndef evaluate(code,inputs):\n    def clean(x):\n        if isinstance(x,float) and not math.isfinite(x): return None\n        if isinstance(x,(list,tuple)): return [clean(y) for y in x]\n        if isinstance(x,dict): return {k:clean(v) for k,v in x.items()}\n        return x\n    lines=code.splitlines()\n    runs=[]\n    for raw in inputs:\n        frames=[]\n        def show(v,h,m):\n            if len(frames)>700 or len(v)>500: raise ValueError(\"Kichikroq misol kiriting.\")\n            n=sys._getframe(1).f_lineno\n            if lines[n-1].strip().startswith('show('):\n                if n<len(lines) and lines[n].strip().startswith(('if ','while ')): n+=1\n                elif n>1:\n                    prev=lines[n-2]\n                    if len(prev)-len(prev.lstrip())==len(lines[n-1])-len(lines[n-1].lstrip()) and ('=' in prev or '.append(' in prev or '.pop(' in prev or '.add(' in prev): n-=1\n            frames.append(dict(line=n,v=clean(list(v)),h=list(h),m=str(m)))\n        env={'show':show}\n        exec(compile(code,'dars.py','exec'),env)\n        result=env['solve'](json.loads(raw))\n        runs.append(dict(f=frames,result=clean(result)))\n    return json.dumps(dict(runs=runs),ensure_ascii=False,allow_nan=False)\n")
 self.onmessage=({data})=>{
 try{
 py.globals.set('text_code',data.code)
 py.globals.set('input_list',JSON.stringify(data.inputs))
 const out=py.runPython('evaluate(text_code,json.loads(input_list))')
 self.postMessage(JSON.parse(out))
 }catch(e){self.postMessage({error:String(e.message).split('\n').slice(-5).join(' ')})}
 }
 self.postMessage({ready:true})
}
boot().catch(e=>postMessage({error:String(e)}))
