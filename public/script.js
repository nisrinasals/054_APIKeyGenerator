const API_URL = 'http://localhost:3000/api';

let generatedData = null;

document.getElementById('generateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    
    const loadingSpinner = document.getElementById('loadingSpinner');
    const resultSection = document.getElementById('resultSection');
    
    loadingSpinner.classList.remove('hidden');
    resultSection.classList.add('hidden');
    
    try {
        const response = await fetch(`${API_URL}/users/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName, email })
        });
        
        const data = await response.json();
        
        if (data.success) {
            generatedData = data.data;
            document.getElementById('apiKeyDisplay').textContent = data.data.apiKey;
            resultSection.classList.remove('hidden');
            document.getElementById('copyMessage').classList.add('hidden');
            document.getElementById('copyIcon').className = 'fas fa-copy';
        } else {
            alert('Error: ' + data.message);
        }
    } catch (error) {
        alert('Terjadi kesalahan. Pastikan server berjalan di http://localhost:3000');
        console.error('Error:', error);
    } finally {
        loadingSpinner.classList.add('hidden');
    }
});

async function copyApiKey() {
    const apiKey = document.getElementById('apiKeyDisplay').textContent;
    
    try {
        await navigator.clipboard.writeText(apiKey);
        
        // Simpan ke database
        const response = await fetch(`${API_URL}/users/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                apiKey: generatedData.apiKey,
                userId: generatedData.userId
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('copyIcon').className = 'fas fa-check';
            document.getElementById('copyMessage').classList.remove('hidden');
            
            setTimeout(() => {
                document.getElementById('copyIcon').className = 'fas fa-copy';
            }, 2000);
        }
    } catch (error) {
        alert('Gagal menyalin API Key');
        console.error('Error:', error);
    }
}