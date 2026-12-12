/*
	Photon by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(() => {
	// Play initial animations on page load.
	window.setTimeout(() => {
		document.body.classList.remove('is-preload');
	}, 100);

	// Skill navigation tiles.
	const navContents = document.querySelectorAll('.r-nav-content');
	const navSelects = document.querySelectorAll('.r-nav-select');

	navContents.forEach((el) => {
		el.style.display = 'none';
	});

	navSelects.forEach((el) => {
		el.classList.remove('selected');
		el.addEventListener('click', () => {
			navContents.forEach((content) => {
				content.style.display = 'none';
			});

			const targetEl = document.getElementById(`r-nav-${el.getAttribute('target')}`);
			if (targetEl) {
				targetEl.style.display = 'block';
			}

			navSelects.forEach((item) => {
				item.classList.remove('selected');
			});
			el.classList.add('selected');
		});
	});

	// Smooth scrolling for .scrolly anchor links (registered after tab toggling so target layout is up to date).
	document.querySelectorAll('.scrolly').forEach((link) => {
		const href = link.getAttribute('href');
		if (!href || !href.startsWith('#') || href.length < 2) {
			return;
		}

		link.addEventListener('click', (event) => {
			const target = document.getElementById(href.slice(1));
			if (!target) {
				return;
			}
			event.preventDefault();
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	});

	// Fun facts.
	const funFacts = [
		"I can recite the first 103 digits of π.",
		"I love dogs and all their funny expressions.",
		"I sometimes memorize stuff for absolutely no reason.",
		"Enthusiastic, Dedicated, Jovial, Optimistic, Positive, Special. That's my motto.",
		"I believe native app development is the future.",
		"I'm learning Japanese, I have memorized around 300 Kanji so far.",
		"I can solve the Rubik's cube (up to 7x7), the Megaminx and others."
	];

	const funFactButton = document.getElementById('fun-fact-select');
	const funFactOutput = document.getElementById('fun-fact');

	if (funFactButton && funFactOutput) {
		funFactButton.addEventListener('click', () => {
			if (funFactButton.classList.contains('disabled')) {
				return;
			}

			const idx = Math.floor(Math.random() * funFacts.length);
			funFactOutput.textContent = funFacts[idx];
			funFactButton.setAttribute('disabled', 'true');
			funFactButton.classList.add('disabled');

			window.setTimeout(() => {
				funFactOutput.textContent = ':)';
				funFactButton.removeAttribute('disabled');
				funFactButton.classList.remove('disabled');
			}, 5000);
		});
	}

	// Replay title Lottie animation on click.
	const animationElement = document.getElementById('title-animation');
	if (animationElement) {
		animationElement.addEventListener('click', () => {
			animationElement.pause();
			animationElement.seek(0);
			animationElement.play();
		});
	}

	// Project detail modals.
	const toggleProjectView = (targetId, visible) => {
		const view = document.getElementById(`r-project-view-${targetId}`);
		if (view) {
			view.style.display = visible ? 'block' : 'none';
		}
	};

	document.querySelectorAll('.r-project-show').forEach((btn) => {
		btn.addEventListener('click', () => {
			toggleProjectView(btn.getAttribute('target'), true);
		});
	});

	document.querySelectorAll('.r-project-close').forEach((btn) => {
		btn.addEventListener('click', () => {
			toggleProjectView(btn.getAttribute('target'), false);
		});
	});

	// Progressive image loading.
	document.querySelectorAll('.image-loading').forEach((div) => {
		const img = div.querySelector('img');
		if (!img) {
			return;
		}

		const loaded = () => {
			div.classList.add('image-loaded');
		};

		if (img.complete) {
			loaded();
		} else {
			img.addEventListener('load', loaded);
		}
	});
})();
