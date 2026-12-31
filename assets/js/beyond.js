(() => {
  // Last two values position each label separately from the geographic pin.
  const places = [
    ['Akbük', 'Muğla, Türkiye', 'akbuk', 'Sailboats anchored between wooded hills', 37.03289, 28.09879, 750, 191],
    ['Petra', 'Lesvos, Greece', 'IMG_6024', 'Sunset over the sea beneath a woven lamp', 39.33110, 26.17910, 557, 237],
    ['Trento', 'Italy', 'IMG_5690', 'A streetlamp lighting fallen leaves on cobblestones', 46.06745, 11.12382, 510, 57],
    ['Rome', 'Italy', 'IMG_5659', 'Storm clouds and bridge reflections on the Tiber', 41.90163, 12.46642, 442, 158],
    ['Seattle', 'Washington, USA', 'IMG_5262', 'The Great Wheel and waterfront beneath scattered clouds', 47.60944, -122.34296, 243, 146],
    ['Los Angeles', 'California, USA', 'IMG_4875', 'Clouds stretching over the city and hills', 34.11824, -118.30064, 186, 349],
    ['Vancouver', 'British Columbia, Canada', 'vancouver', 'Boats and the Vancouver skyline reflected in the marina, framed by evergreen branches', 49.29786, -123.12222, 156, 46],
    ['San Francisco', 'California, USA', 'san-francisco', 'Golden Gate Bridge above the rocky shoreline', 37.79380, -122.48303, 195, 247],
    ['Evanston', 'Illinois, USA', 'evanston', 'Snow along the Lake Michigan shoreline beneath pink and gray clouds', 42.05161, -87.67086, 515, 370],
    ['Bolzano', 'Italy', 'bolzano', 'Cyclists crossing Piazza Walther beneath the cathedral spire and mountains', 46.49853, 11.35464, 702, 55],
    ['New York', 'NY, USA', 'dumbo', 'Manhattan Bridge framing the Empire State Building from Washington Street in DUMBO, Brooklyn', 40.70330, -73.98958, 795, 350],
    ['Lake Como', 'Italy', 'lake-como', 'Hillside homes above Lake Como in Cernobbio', 45.84594, 9.07514, 948, 94]
  ];
  const root = document.querySelector('.beyond');
  const map = root.querySelector('.atlas');
  const svg = map.querySelector('svg');
  const modal = root.querySelector('dialog');
  const coordinate = (n, pos, neg) => Math.abs(n).toFixed(5) + '° ' + (n < 0 ? neg : pos);
  modal.querySelector('button').onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };
  places.forEach(([city, region, file, alt, lat, lon, lx, ly]) => {
    const x = 3 * (180 + lon), y = 3 * (90 - lat);
    svg.insertAdjacentHTML('beforeend', `<line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}" stroke="#275654" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4" fill="#a34323" stroke="white"/>`);
    const pin = document.createElement('button');
    pin.textContent = city;
    pin.style.left = lx / 10.8 + '%';
    pin.style.top = ly / 4.5 + '%';
    map.append(pin);
    const card = document.createElement('article');
    card.innerHTML = `<button class="photo"><img loading="lazy" src="/images/beyond/${file}.webp" alt="${alt}"></button>
      <div class="caption"><strong>${city}, ${region}</strong>
      <a href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}" aria-label="View ${city} on Google Maps">${coordinate(lat,'N','S')} · ${coordinate(lon,'E','W')} ↗</a></div>`;
    const photo = card.querySelector('button');
    if (file === 'dumbo') photo.classList.add('portrait');
    if (file === 'akbuk') photo.classList.add('wide-source');
    if (['san-francisco', 'evanston', 'bolzano', 'lake-como'].includes(file)) photo.classList.add('panorama');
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
