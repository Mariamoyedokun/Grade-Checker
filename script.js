function checkGrade() {
    let gradeScore = Number(document.getElementById('gradeScore').value);
    let studentName = document.getElementById('studentName').value;
    let resultElement = document.getElementById('result');
    let avatarElement = document.getElementById('resultAvatar');

    if (studentName && !isNaN(gradeScore)) {
        // Switch Views: Hide Input Page, Show Result Page
        document.getElementById('inputPage').style.display = 'none';
        document.getElementById('resultPage').style.display = 'block';

        // Update Avatar Initial
        avatarElement.innerText = studentName.charAt(0).toUpperCase();

        // GRADING LOGIC
        if (gradeScore >= 4.50 && gradeScore <= 5.00) {
            resultElement.innerHTML = `
                <span class="res-name">${studentName}</span>
                <span class="res-emoji">🎖️</span>
                <span class="res-class-badge res-first">First Class</span>
                <span class="res-standing">Excellent Academic Standing</span>
                <span class="res-remark">👏 Outstanding Performance! You have set a high standard for academic excellence. Keep it up.</span>
            `;
        } else if (gradeScore >= 3.50 && gradeScore < 4.50) {
            resultElement.innerHTML = `
                <span class="res-name"> ${studentName}</span>
                <span class="res-emoji">🌟</span>
                <span class="res-class-badge res-second-up">Second Class Upper</span>
                <span class="res-standing">Very Good Standing</span>
                <span class="res-remark">📈 Strong performance! You are very close to the top tier. Keep pushing higher.</span>
            `;
        } else if (gradeScore >= 2.40 && gradeScore < 3.50) {
            resultElement.innerHTML = `
                <span class="res-name">${studentName}</span>
                <span class="res-emoji">📚</span>
                <span class="res-class-badge res-second-low">Second Class Lower</span>
                <span class="res-standing">Good Standing</span>
                <span class="res-remark">👍 Good effort! Consistency will be your key to achieving even greater results.</span>
            `;
        } else if (gradeScore >= 1.50 && gradeScore < 2.40) {
            resultElement.innerHTML = `
                <span class="res-name">${studentName}</span>
                <span class="res-emoji">📖</span>
                <span class="res-class-badge res-third">Third Class</span>
                <span class="res-standing">Fair Standing (Improvement Needed)</span>
                <span class="res-remark">⚠️ You need to dedicate more time to your studies. Stay focused and seek help if needed.</span>
            `;
        } else if (gradeScore >= 1.00 && gradeScore < 1.50) {
            resultElement.innerHTML = `
                <span class="res-name">${studentName}</span>
                <span class="res-emoji">⚠️</span>
                <span class="res-class-badge res-pass">Pass</span>
                <span class="res-standing">Minimum Pass Standing</span>
                <span class="res-remark">⛔ Critical performance level. Immediate effort is required to improve your standing.</span>
            `;
        } else if (gradeScore >= 0.00 && gradeScore < 1.00) {
            resultElement.innerHTML = `
                <span class="res-name">${studentName}</span>
                <span class="res-emoji">🚫</span>
                <span class="res-class-badge res-fail">Fail</span>
                <span class="res-standing">Academic Risk (Fail)</span>
                <span class="res-remark">❌ Failure is not the end. Take this as a learning opportunity and consult your advisor.</span>
            `;
        } else {
            resultElement.innerHTML = '<span style="color: var(--clr-fail); font-size: 1rem;">Invalid CGPA, please enter a correct CGPA between 0.00-5.00</span>';
        }

        // Trigger fade-in animation
        resultElement.classList.remove('show');
        setTimeout(() => {
            resultElement.classList.add('show');
        }, 10);

    } else {
        alert("Please enter both your name and a valid CGPA score.");
    }
}

function goBack() {
    // Switch Views back: Show Input Page, Hide Result Page
    document.getElementById('inputPage').style.display = 'block';
    document.getElementById('resultPage').style.display = 'none';
    
    // Optional: Clear the score field
    document.getElementById('gradeScore').value = "";
}