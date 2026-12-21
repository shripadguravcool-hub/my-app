import React,{useState} from 'react'


export default function TextForm(props) {
  const [text,setText] = useState("")
  const heandleUpClick = () =>{
    let newtext = text.toUpperCase()
    setText(newtext)
    props.showAlert("Converted to Upper Case","success")
  }

   const heandleLoClick = () =>{
    let newtext = text.toLowerCase()
    setText(newtext)
    props.showAlert("Converted to Lower Case","success")
  }

  const heandleClearClick = () =>{
    let newtext = ""
    setText(newtext)
    props.showAlert("The text is Clear","success")
  }

  const handleOnChange = (event) => { 
      setText(event.target.value)
//1. (event): Whenever you type a letter, React automatically creates an object containing all the details about that action (called an event). Passing event inside the parentheses catches that information.
// 2. event.target: This points directly to the HTML element where the typing happened—in your case, the <textarea> box.
// 3. .value: This grabs the complete, updated text currently inside that <textarea>.
  }

  return (
    <div style={{color:props.mode === 'light'?'black':'white'}}>
      <div className="container">
      <div class="mb-3">
        <label for="exampleFormControlTextarea1" class="form-label" >Example textarea</label>
        <textarea class="form-control" id="exampleFormControlTextarea1" rows="13"value={text} onChange={handleOnChange}style={{backgroundColor:props.mode === 'dark'?'grey':'grey',color:props.mode === 'light'?'black':'white'}}></textarea>
      </div>
      <div className="container">
        <button type="button" class="btn btn-primary mx-2 my-2 mt-0" onClick={heandleUpClick}>Convert To Upper Case</button>
        <button type="button" class="btn btn-primary mx-2 my-2 mt-0"onClick={heandleLoClick}>Convert To Lower Case</button>
        <button type="button" class="btn btn-primary mx-2 my-2 mt-0"onClick={heandleClearClick}>Clear Text</button>
      </div>
      </div>
    </div>
  )
}
