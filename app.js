// Find the checkbox and all of the sample place cards.
const accessCheckbox = document.querySelector('#step-free-filter');
const places = document.querySelectorAll('.place');

// Show only places with step-free access when the checkbox is selected.
accessCheckbox.addEventListener('change', function () {
  places.forEach(function (place) {
    const isStepFree = place.dataset.access === 'step-free';
    place.hidden = this.checked && !isStepFree;
  }, this);
});
