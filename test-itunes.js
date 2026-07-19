fetch('https://itunes.apple.com/search?term=blinding+lights&limit=1&entity=song')
  .then(res => res.json())
  .then(data => console.log(data.results[0].trackViewUrl));
