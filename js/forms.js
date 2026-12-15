document.addEventListener('DOMContentLoaded', () => {
    // Tanggal pengambilan minimal 3 hari dari hari ini (waktu lokal)
    const d = new Date();
    d.setDate(d.getDate() + 3);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    document.getElementById('c-tgl').min = d.toISOString().slice(0, 10);

    document.querySelectorAll('.order-form').forEach(form => {
        const status = form.querySelector('.form-status');
        const button = form.querySelector('button[type="submit"]');
        const show = (type, text) => {
            status.className = 'form-status mt-3 alert alert-' + type;
            status.textContent = text;
        };
        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (!SCRIPT_URL) {
                show('warning', 'Formulir belum terhubung ke Google Sheets (SCRIPT_URL di js/config.js masih kosong).');
                return;
            }
            const data = new URLSearchParams(new FormData(form));
            data.append('form', form.dataset.form);
            button.disabled = true;
            show('info', 'Mengirim pesanan...');
            try {
                const response = await fetch(SCRIPT_URL, { method: 'POST', body: data });
                const result = await response.json();
                if (!result.ok) throw new Error(result.error);
                form.reset();
                show('success', 'Terima kasih! Pesanan sudah kami terima dan akan dikonfirmasi via WhatsApp.');
            } catch (error) {
                show('danger', 'Pesanan gagal terkirim. Coba lagi atau hubungi kami via WhatsApp.');
            } finally {
                button.disabled = false;
            }
        });
    });
});
