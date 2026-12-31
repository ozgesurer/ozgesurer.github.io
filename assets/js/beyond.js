(() => {
  // Last two values position each label separately from the geographic pin.
  const places = [
    ['Akbük', 'Muğla, Türkiye', 'akbuk', 'Sailboats anchored between wooded hills', 37.03289, 28.09879, 685, 183],
    ['Petra', 'Lesvos, Greece', 'IMG_6024', 'Sunset over the sea beneath a woven lamp', 39.33110, 26.17910, 569, 200],
    ['Trento', 'Italy', 'IMG_5690', 'A streetlamp lighting fallen leaves on cobblestones', 46.06745, 11.12382, 579, 67],
    ['Rome', 'Italy', 'IMG_5659', 'Storm clouds and bridge reflections on the Tiber', 41.90163, 12.46642, 481, 160],
    ['Seattle', 'Washington, USA', 'IMG_5262', 'The Great Wheel and waterfront beneath scattered clouds', 47.60944, -122.34296, 124, 127],
    ['Los Angeles', 'California, USA', 'IMG_4875', 'Clouds stretching over the city and hills', 34.11824, -118.30064, 248, 169],
    ['Vancouver', 'British Columbia, Canada', 'vancouver', 'Boats and the Vancouver skyline reflected in the marina, framed by evergreen branches', 49.29786, -123.12222, 176, 83],
    ['San Francisco', 'California, USA', 'san-francisco', 'Golden Gate Bridge above the rocky shoreline', 37.79380, -122.48303, 139, 186],
    ['Evanston', 'Illinois, USA', 'evanston', 'Snow along the Lake Michigan shoreline beneath pink and gray clouds', 42.05161, -87.67086, 271, 97],
    ['Bolzano', 'Italy', 'bolzano', 'Cyclists crossing Piazza Walther beneath the cathedral spire and mountains', 46.49853, 11.35464, 677, 103],
    ['New York', 'NY, USA', 'dumbo', 'Manhattan Bridge framing the Empire State Building from Washington Street in DUMBO, Brooklyn', 40.70330, -73.98958, 363, 151],
    ['Lake Como', 'Italy', 'lake-como', 'Hillside homes above Lake Como in Cernobbio', 45.84594, 9.07514, 474, 108],
    ['London', 'United Kingdom', 'london', 'Leafy branches framing the stone arches and lamps at the Palace of Westminster', 51.50097, -0.12539, 486, 68],
    ['Puerto Vallarta', 'Mexico', 'puerto-vallarta', 'A gull perched on a seahorse sculpture above the waves at sunset', 20.59639, -105.24008, 341, 209]
  ];
  const root = document.querySelector('.beyond');
  const map = root.querySelector('.atlas');
  // Each panel crops the same equirectangular projection as the pins.
  map.replaceChildren();
  const panels = [[85, 50, 'North America'], [420, 45, 'Europe & Türkiye']].map(([left, top, title]) => {
    const panel = document.createElement('section');
    panel.innerHTML = `<header><span>${title}</span></header>
      <div class="map-panel">
        <svg viewBox="${left} ${top} 330 180" aria-hidden="true">
          <image href="/images/beyond/regions.svg" width="1080" height="450"/>
          <g></g>
        </svg>
      </div>`;
    map.append(panel);
    const svg = panel.querySelector('svg');
    return {left, top, svg, lines: svg.querySelector('g'), box: svg.parentNode};
  });
  const modal = root.querySelector('dialog');
  const coordinate = (n, pos, neg) => Math.abs(n).toFixed(5) + '° ' + (n < 0 ? neg : pos);
  modal.querySelector('button').onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };
  places.forEach(([city, region, file, alt, lat, lon, lx, ly]) => {
    const x = 3 * (180 + lon), y = 3 * (90 - lat);
    const {left, top, svg, lines, box} = panels[lon < -30 ? 0 : 1];
    lines.insertAdjacentHTML('beforeend', `<line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}"/>`);
    svg.insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${y}" r="2.05"/>`);
    const pin = document.createElement('button');
    pin.textContent = city;
    pin.style.left = (lx - left) / 3.3 + '%';
    pin.style.top = (ly - top) / 1.8 + '%';
    box.append(pin);
    const dot = svg.lastElementChild;
    const line = lines.lastElementChild;
    function highlight(active) {
      dot.classList.toggle('selected', active);
      line.classList.toggle('selected', active);
    }
    pin.onmouseenter = pin.onfocus = () => highlight(true);
    pin.onmouseleave = pin.onblur = () => highlight(false);
    const card = document.createElement('article');
    card.innerHTML = `<button class="photo"><img loading="lazy" src="/images/beyond/${file}.webp" alt="${alt}"></button>
      <div class="caption"><strong>${city}, ${region}</strong>
      <a href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}" aria-label="View ${city} on Google Maps">${coordinate(lat,'N','S')} · ${coordinate(lon,'E','W')} ↗</a></div>`;
    const photo = card.querySelector('button');
    if (file === 'dumbo') photo.classList.add('portrait');
    if (file === 'akbuk') photo.classList.add('wide-source');
    if (['san-francisco', 'evanston', 'bolzano', 'lake-como', 'london', 'puerto-vallarta'].includes(file)) photo.classList.add('panorama');
    if (file === 'puerto-vallarta') photo.firstChild.style.objectPosition = 'left center';
    pin.ariaLabel = photo.ariaLabel = 'Open photograph of ' + city;
    pin.onclick = photo.onclick = () => {
      const holder = modal.querySelector('.large');
      holder.className = 'large ' + photo.className;
      const image = photo.firstChild.cloneNode();
      image.loading = 'eager';
      holder.replaceChildren(image);
      modal.querySelector('.details').replaceChildren(card.lastElementChild.cloneNode(true));
      modal.showModal();
    };
    root.querySelector('.places').append(card);
  });
  map.hidden = false;
})();
