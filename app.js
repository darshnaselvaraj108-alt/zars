(function () {
  var STORAGE_KEY = 'zephyr';

  // Reset hook: clear saved data when reset=1 is in the URL, then clean the URL.
  var params = new URLSearchParams(location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  var sampleData = {
    name: 'Priya',
    age: '18',
    weight: '55',
    height: '152',
    condition: 'asthma',
    phone: '9807542367',
    emergencyContact: '9876589076',
    doctorContact: '7890765362'
  };

  function loadData() {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return sampleData;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return sampleData;
    }
  }

  function renderInfo(data) {
    document.getElementById('display-name').textContent = data.name;
    document.getElementById('display-age').textContent = data.age;
    document.getElementById('display-weight').textContent = data.weight;
    document.getElementById('display-height').textContent = data.height;
    document.getElementById('display-condition').textContent = data.condition;
    document.getElementById('display-phone').textContent = data.phone;
    document.getElementById('display-emergency').textContent = data.emergencyContact;
    document.getElementById('display-doctor').textContent = data.doctorContact;

    var callBtn = document.getElementById('call-emergency-btn');
    if (callBtn && data.emergencyContact) {
      callBtn.setAttribute('href', 'tel:' + data.emergencyContact.replace(/\s+/g, ''));
    }
  }

  var currentData = loadData();
  renderInfo(currentData);
})();
