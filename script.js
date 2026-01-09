        // Set the release date for Avengers: Doomsday
        // Note: Release dates are subject to change by the studio.
        const releaseDate = new Date("December 18, 2026 00:00:00").getTime();
		const targetDate = new Date("2026-12-18T05:00:00");

        function updateCountdown() {

            const now = new Date();
			const distance = targetDate - now;

            if (distance < 0) {
                // If the date has passed
                document.querySelector('.countdown-container').innerHTML = "<div class='time-box' style='width:100%'><span class='number'>DOOM IS HERE</span></div>";
                document.querySelector('.subtitle').style.display = 'none';
                return;
            }

			let yearDiff = targetDate.getFullYear() - now.getFullYear();
			            let monthDiff = targetDate.getMonth() - now.getMonth();
			            
			            // 2. Adjust if the current month hasn't reached the target day yet
			            // (e.g. It is Jan 20th, target is Feb 18th -> That is 0 months, not 1)
			            if (monthDiff < 0 || (monthDiff === 0 && now.getDate() > targetDate.getDate())) {
							                yearDiff--;
							                monthDiff += 12;
							            }

			if (now.getDate() > targetDate.getDate()) {
	              monthDiff--;
	        }

			const totalMonths = (yearDiff * 12) + monthDiff;
			let dateWithMonthsAdded = new Date(now);
			dateWithMonthsAdded.setMonth(now.getMonth() + totalMonths);
			const remainingDiff = targetDate - dateWithMonthsAdded;

            // Calculate time components
            const days = Math.floor( remainingDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor(( remainingDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor(( remainingDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor(( remainingDiff % (1000 * 60)) / 1000);

            // Update the DOM
            document.getElementById("months").innerText = totalMonths;
            document.getElementById("days").innerText = days;
            document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
            document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
            document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
        }

        // Run immediately, then every second
        updateCountdown();
        setInterval(updateCountdown, 1000);
