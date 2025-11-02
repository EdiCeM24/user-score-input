
const mathEl = document.getElementById('math');
const scienceEl = document.getElementById('science');
const englishEl = document.getElementById('english');
const totalScore = document.getElementById('total-score');
const calculateBtn = document.getElementById('calculate-btn');

calculateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    try {
        const mathInput = parseFloat(mathEl.value);
        const scienceInput = parseFloat(scienceEl.value);
        const englishInput = parseFloat(englishEl.value);

        if(isNaN(mathInput) || isNaN(scienceInput) || isNaN(englishInput)) {
            totalScore.textContent = 'Please enter valid scores';
        } else {
            const totalInput = mathInput + scienceInput + englishInput;
            totalScore.textContent = `Your total score is:  ${totalInput}`;
        }
        
    } catch (error) {
        console.log(error);
    }
    
});
