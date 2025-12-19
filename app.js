const checkButton = document.getElementById('check-quantity-button');
const qrPanel = document.getElementById('my-panel');
const checkQuantity = document.getElementById('quantity-checker');
let responses = [];

// Go back and delete buttons do not work when multiple responses are present

checkButton.addEventListener('click', () => {

    const quantity = checkQuantity.value.trim();

    if (quantity === '') {
        return;
    }

    const quantityNumber = parseInt(quantity);

    if (isNaN(quantityNumber) || quantityNumber <= 0) {
        alert('Please enter a valid positive number.');
        return;
    }

    responses.push({
        quantity: quantityNumber,
        timestamp: new Date().toISOString()
    });

    localStorage.setItem('quantityResponses', JSON.stringify(responses));

    console.log('Responses:', responses);
    checkQuantity.value = '';

    goToResponse();

    const rows = qrPanel.querySelectorAll('.response-row');

});

qrPanel.addEventListener('click', (event) => {

    const row = event.target.closest('.response-row');
    if (!row) return;

    const index = Number(row.dataset.index);


        if (event.target && event.target.classList.contains('delete-button')) {
            event.stopPropagation(); // Prevent triggering the row click event 
            const row = event.target.closest('.response-row');
            row.classList.add('removing');
            setTimeout(() => {

                responses.splice(index, 1);
                localStorage.setItem('quantityResponses', JSON.stringify(responses));
                goToResponse();

            }, 250); // Match the CSS transition duration
        }

        if (event.target && event.target.classList.contains('go-there-button')) {

            row.style.fontWeight = 'bold';

            qrPanel.innerHTML = `
                <div class="response-row" style="padding: 10px; cursor:pointer;">
                    <button id="go-back-button">Go Back</button>
                    <h3> Details for TimeStamp: ${formatTimestamp(responses[index].timestamp)} </h3>
                    <p> Track Number: TRK${index + 1000}  </p>
                    <p> Work Order Number: WO${index + 5000} </p>
                    <p> Supervisor: John Doe  </p>
                    <p> Job Order Number: JO${index + 2000}  </p>
                </div>
                 <h3>  Reel: ${responses[index].quantity * 10} </h3>
                 <h3>  Weight  : ${responses[index].quantity * 2} kg </h3>
                 <h3>  Description: Located in Warehouse Aisle 3 </h3>

            `;

            return;
        }

        if (event.target && event.target.id === 'go-back-button') {

            goToResponse();

            const rows = qrPanel.querySelectorAll('.response-row');
        }
});


function goToResponse() {
    qrPanel.innerHTML = responses.map((r, i) => `
        <div class="response-row" data-index="${i}" style="border: none; cursor:pointer;">
            <strong> Quantity: </strong> ${r.quantity}
            <strong> Checked At: </strong> ${formatTimestamp(r.timestamp)}
            <button class="delete-button">Delete</button>
            <button class="go-there-button">Go To</button>
        </div>
        ${i < responses.length - 1
            ? '<hr style="border:0; border-top:1px solid #ccc; margin:10px 0;">'
            : ''}
    `).join('');

}

function formatTimestamp(isoString) {
    const date = new Date(isoString);
    
    const pad = n => String(n).padStart(2, '0');

    const fullYear = date.getFullYear()
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());

    return `${fullYear}-${month}-${day} ${hours}:${minutes}:${seconds}`;

}

//retrive from local storage
const storedResponses = localStorage.getItem('quantityResponses');
if (storedResponses) {
    responses = JSON.parse(storedResponses);
    goToResponse();
}


//set key (key called object, key called name)
//set json object
//store as json string, when retrive - json encode 