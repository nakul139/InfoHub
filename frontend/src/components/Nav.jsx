export default function Nav({active, onChange}){
const items = [
{id:'weather', label:'Weather'},
{id:'convert', label:'Currency'},
{id:'quotes', label:'Motivation'}
]
return (
<div className="flex gap-2">
{items.map(i => (
<button
key={i.id}
onClick={() => onChange(i.id)}
className={`px-3 py-2 rounded ${active===i.id? 'bg-sky-600 text-white' : 'bg-slate-100'}`}
>{i.label}</button>
))}
</div>
)
}