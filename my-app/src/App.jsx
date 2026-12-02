import './App.css'
import Button from './Button'
import { MyButton, MyButton1 } from './Button'
import UserDetails from './UserDetails'
function App() {
  const people = [
            'Creola Katherine Johnson: mathematician',
            'Mario José Molina-Pasquel Henríquez: chemist',
            'Mohammad Abdus Salam: physicist',
            'Percy Lavon Julian: chemist',
            'Subrahmanyan Chandrasekhar: astrophysicist'
          ];
  export default function List() {
    const listItems = people.map(person =>
      <li>{person}</li>
    );
  return <ul>{listItems}</ul>;
}