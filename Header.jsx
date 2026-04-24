
//import './App.css'

//import Header from '/components/Header'
import './Header.css'

export default function Header({card})
{
  return(
    
    <>
     <header>
    {/*<h1>{title}  {color} {year}</h1>*/}


    {card}

    <nav className="navigation">
      <a href="#">Home</a>
      <a href="#">     About Us</a>
       <a href="#">    Contact Us</a>
    </nav>
    </header>

     </>
  )
}