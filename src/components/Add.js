export default function handleEvt (input,setInput,setItem) {
    if (!input.trim()) return;
    setItem((prev) => [...prev,{text:input,checked:false}]);
    console.log()
    setInput("");
  };