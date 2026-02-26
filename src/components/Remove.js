export default function remove(index,setItem){
    setItem(prev => prev.filter((_,i) => i!==index));
}