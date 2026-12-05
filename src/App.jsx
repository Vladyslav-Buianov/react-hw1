import './App.css'

function App() {
const name = "Владислав Буянов";
const welcome = "Ласкаво просимо до нашого сайту!";
const imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkm99dOdmRY5uVk-3eyVDjcL-oC4szlDod60IdWMeF1w&s=10";
const imgDesk = "Verity";
const site = {name: "Youtube", url: "https://www.youtube.com/"};
const numberOne = 2;
const numberTwo = 6;
const colors = ["Червоний", "Синій", "Зелений"];
  return (
    <>
      <h1>{name}</h1>
      <p>{welcome}</p>
      <img src={imageUrl} alt={imgDesk} />
      <a target="_blank" href={site.url}>{site.name}</a>
      <p>{numberOne} + {numberTwo} = {numberOne + numberTwo}</p>
      <ul>{colors.map((color)=> {
        return(
          <li key={color}>
            <p>{color}</p>
          </li>
        )
      })}</ul>
    </>
  )
}

export default App
