export default function CheckText(index, setItem) {
  setItem(prev => {    
    return prev.map((item, i) =>i === index ? { ...item, checked: !item.checked } : item
    );
  });
};