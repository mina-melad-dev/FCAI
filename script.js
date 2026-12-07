const profileDialog = document.getElementById('profileDialog');
const closeDialog = document.getElementById('closeDialog');

function addTags(listId, groupId, items) {
  const list = document.getElementById(listId);
  const group = document.getElementById(groupId);
  list.textContent = '';

  if (!items) {
    group.hidden = true;
    return;
  }

  group.hidden = false;
  items.split('|').forEach(function (item) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = item;
    list.appendChild(tag);
  });
}

document.querySelectorAll('.member-card').forEach(function (card) {
  card.addEventListener('click', function () {
    const name = card.dataset.name;
    const email = card.dataset.email;
    const phone = card.dataset.phone;

    document.getElementById('dialogPhoto').src = card.dataset.photo;
    document.getElementById('dialogPhoto').alt = name;
    document.getElementById('dialogName').textContent = name;
    document.getElementById('dialogMajor').textContent = card.dataset.major;
    document.getElementById('dialogUniversity').textContent = card.dataset.university;
    document.getElementById('dialogYear').textContent = card.dataset.year;

    const emailLink = document.getElementById('dialogEmail');
    emailLink.href = 'mailto:' + email;
    emailLink.textContent = email;

    const phoneLink = document.getElementById('dialogPhone');
    if (phone) {
      phoneLink.hidden = false;
      phoneLink.href = 'tel:' + phone.replace(/[^+\d]/g, '');
      phoneLink.textContent = phone;
    } else {
      phoneLink.hidden = true;
    }

    const instagramLink = document.getElementById('dialogInstagram');
    instagramLink.hidden = !card.dataset.instagram;
    instagramLink.href = card.dataset.instagram || '#';

    addTags('dialogInterests', 'interestsGroup', card.dataset.interests);
    addTags('dialogSkills', 'skillsGroup', card.dataset.skills);
    profileDialog.showModal();
  });
});

closeDialog.addEventListener('click', function () {
  profileDialog.close();
});

profileDialog.addEventListener('click', function (event) {
  if (event.target === profileDialog) {
    profileDialog.close();
  }
});
