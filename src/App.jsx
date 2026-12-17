import Accordion from "./components/Accordion/Accordion";
import SearchableList from "./components/Accordion/SearchableList/SearchableList";
import Place from "./Place";

import savannaImg from './assets/african-savanna.jpg';
import amazonImg from './assets/amazon-river.jpg';
import caribbeanImg from './assets/caribbean-beach.jpg';
import desertImg from './assets/desert-dunes.jpg';
import forestImg from './assets/forest-waterfall.jpg';

const PLACES = [
  {
    id: 'african-savanna',
    image: savannaImg,
    title: 'African Savanna',
    description: 'Experience the beauty of nature.',
  },
  {
    id: 'amazon-river',
    image: amazonImg,
    title: 'Amazon River',
    description: 'Get to know the largest river in the world.',
  },
  {
    id: 'caribbean-beach',
    image: caribbeanImg,
    title: 'Caribbean Beach',
    description: 'Enjoy the sun and the beach.',
  },
  {
    id: 'desert-dunes',
    image: desertImg,
    title: 'Desert Dunes',
    description: 'Discover the desert life.',
  },
  {
    id: 'forest-waterfall',
    image: forestImg,
    title: 'Forest Waterfall',
    description: 'Listen to the sound of the water.',
  },
];

function App() {
  return <main>
    <section>
      <h2>Why work with us?</h2>
      <Accordion className="accordion">
        <Accordion.Item className="accordion-item" id="item-1">
          <Accordion.Title className="accordion-item-title">Item 1</Accordion.Title>
          <Accordion.Content className="accordion-item-content">
            <article>
              <p>This is the content for Item 1.</p>
              <p>Additional details for Item 1.</p>
            </article>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item className="accordion-item" id="item-2">
          <Accordion.Title className="accordion-item-title">Item 2</Accordion.Title>
          <Accordion.Content className="accordion-item-content">
            <article>
              <p>This is the content for Item 2.</p>
              <p>Additional details for Item 2.</p>
            </article>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </section>
    <section>
      <h2>Searchable List</h2>
      <SearchableList items={PLACES} itemKeyFn={(item) => item.id}>
        {(item) => <Place item={item} />}
      </SearchableList>
      <SearchableList items={['item1','item2']} itemKeyFn={(item) => item}>
        {(item) => item}
      </SearchableList>
    </section>
  </main>
}

export default App;
