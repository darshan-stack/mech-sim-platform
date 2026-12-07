"use client"

import { Suspense, useMemo, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Grid, ContactShadows } from "@react-three/drei"
import { ArrowLeft, Bot, RotateCcw, Play, Pause, SlidersHorizontal, Cpu, Activity } from "lucide-react"
import Link from "next/link"
import * as THREE from "three"

function RobotArm({ joint1, joint2, gripper }: { joint1: number; joint2: number; gripper: number }) {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.52, 0.62, 0.35, 48]} />
        <meshStandardMaterial color="#334155" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.22, 32]} />
        <meshStandardMaterial color="#64748b" metalness={0.65} roughness={0.3} />
      </mesh>
      <group position={[0, 0.58, 0]} rotation={[0, joint1, 0]}>
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[0.22, 1.18, 0.22]} />
          <meshStandardMaterial color="#0ea5e9" metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.16, 0]} castShadow>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.2} />
        </mesh>
        <group position={[0, 1.18, 0]} rotation={[0, 0, joint2]}>
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.18, 0.96, 0.18]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.5} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.98, 0]} castShadow>
            <boxGeometry args={[0.32, 0.16, 0.28]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[-0.13, 1.14, 0]} rotation={[0, 0, -gripper * 0.35]} castShadow>
            <boxGeometry args={[0.07, 0.34, 0.09]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.45} roughness={0.32} />
          </mesh>
          <mesh position={[0.13, 1.14, 0]} rotation={[0, 0, gripper * 0.35]} castShadow>
            <boxGeometry args={[0.07, 0.34, 0.09]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.45} roughness={0.32} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function Scene({ joint1, joint2, gripper }: { joint1: number; joint2: number; gripper: number }) {
  return (
    <Canvas camera={{ position: [5, 4, 6], fov: 42 }} shadows dpr={[1, 2]}>
      <color attach="background" args={["#0b1220"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 8, 5]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 3, -3]} intensity={0.7} color="#38bdf8" />
      <Suspense fallback={null}>
        <RobotArm joint1={joint1} joint2={joint2} gripper={gripper} />
        <Grid position={[0, 0.01, 0]} args={[18, 18]} cellSize={0.5} cellThickness={0.5} cellColor="#334155" sectionSize={2} sectionThickness={1} sectionColor="#475569" fadeDistance={18} infiniteGrid />
        <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={10} blur={2.5} far={4} />
      </Suspense>
      <OrbitControls makeDefault minDistance={3} maxDistance={12} maxPolarAngle={Math.PI / 2.05} />
    </Canvas>
  )
}

function Control({ label, value, min, max, onChange, suffix = "°" }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; suffix?: string }) {
  return (
    <label className="block space-y-2">
      <div className="flex justify-between text-sm"><span className="text-slate-300">{label}</span><span className="font-mono text-cyan-300">{value}{suffix}</span></div>
      <input aria-label={label} className="w-full accent-cyan-400" type="range" min={min} max={max} value={value} onChange={e => onChange(Number(e.target.value))} />
    </label>
  )
}

export default function PhysicalAIStudio() {
  const [joint1, setJoint1] = useState(24)
  const [joint2, setJoint2] = useState(-32)
  const [gripper, setGripper] = useState(35)
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState("Manual")
  const reset = () => { setJoint1(24); setJoint2(-32); setGripper(35); setRunning(false) }
  const status = useMemo(() => running ? "Simulation running" : "Ready for commands", [running])
  return (
    <main className="min-h-screen bg-[#080e19] text-slate-100">
      <header className="flex h-16 items-center justify-between border-b border-slate-800 px-5 lg:px-8">
        <div className="flex items-center gap-3"><Link href="/" className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white" aria-label="Back to home"><ArrowLeft size={18} /></Link><div className="flex items-center gap-2"><div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300"><Bot size={20} /></div><div><div className="font-semibold tracking-wide">Physical AI Studio</div><div className="text-[11px] text-slate-500">Interactive robotics workspace</div></div></div></div>
        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Browser simulation</div>
      </header>
      <div className="mx-auto max-w-[1600px] p-4 lg:p-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">Workspace / Manipulation</p><h1 className="mt-2 text-2xl font-semibold tracking-tight lg:text-3xl">Robot arm sandbox</h1><p className="mt-1 text-sm text-slate-400">Explore joint motion and gripper positioning in a live 3D scene.</p></div><div className="flex gap-2"><button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"><RotateCcw size={15}/> Reset</button><button onClick={() => setRunning(!running)} className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300">{running ? <Pause size={15}/> : <Play size={15}/>} {running ? "Pause" : "Run"}</button></div></div>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1423]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3"><div className="flex items-center gap-2 text-sm font-medium"><Activity size={16} className="text-cyan-300"/> 3D viewport</div><div className="text-xs text-slate-500">Drag to orbit · Scroll to zoom</div></div>
            <div className="h-[440px] lg:h-[570px]"><Scene joint1={joint1 * Math.PI / 180} joint2={joint2 * Math.PI / 180} gripper={gripper / 100}/></div>
            <div className="grid grid-cols-3 border-t border-slate-800 text-center">{[["J1 BASE", joint1 + "°"],["J2 SHOULDER", joint2 + "°"],["GRIPPER", gripper + "%"]].map(([k,v])=><div key={k} className="border-r border-slate-800 px-2 py-3 last:border-0"><div className="text-[10px] tracking-widest text-slate-500">{k}</div><div className="mt-1 font-mono text-sm text-cyan-200">{v}</div></div>)}</div>
          </section>
          <aside className="space-y-4">
            <section className="rounded-2xl border border-slate-800 bg-[#0b1423] p-5"><div className="mb-4 flex items-center gap-2"><SlidersHorizontal size={17} className="text-cyan-300"/><h2 className="font-semibold">Joint controls</h2></div><div className="space-y-6"><Control label="Base rotation" value={joint1} min={-180} max={180} onChange={setJoint1}/><Control label="Shoulder angle" value={joint2} min={-120} max={120} onChange={setJoint2}/><Control label="Gripper opening" value={gripper} min={0} max={100} suffix="%" onChange={setGripper}/></div></section>
            <section className="rounded-2xl border border-slate-800 bg-[#0b1423] p-5"><div className="mb-3 flex items-center gap-2"><Cpu size={17} className="text-cyan-300"/><h2 className="font-semibold">Runtime status</h2></div><div className="flex items-center justify-between text-sm"><span className="text-slate-400">Engine</span><span className="text-slate-200">Three.js / WebGL</span></div><div className="mt-3 flex items-center justify-between text-sm"><span className="text-slate-400">Control mode</span><select value={mode} onChange={e=>setMode(e.target.value)} className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs"><option>Manual</option><option>Assisted</option></select></div><div className="mt-3 flex items-center justify-between text-sm"><span className="text-slate-400">Status</span><span className={running ? "text-emerald-300" : "text-slate-300"}>{status}</span></div></section>
            <section className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-amber-200">Simulation scope</p><p className="mt-2 text-xs leading-5 text-slate-400">This is a browser-based kinematic visualizer, not a physics-validated robot controller. MuJoCo, CoppeliaSim and ROS 2 adapters can be connected as a later integration layer.</p></section>
          </aside>
        </div>
      </div>
    </main>
  )
}
