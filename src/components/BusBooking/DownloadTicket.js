const downloadTicket = ({ bookingId, busData, selectedSeats, passengerForm, paymentMethod, totalPrice }) => {
  const seatItems = selectedSeats.map(s => {
    const deck = s.deckType && s.deckType !== 'single' ? ` (${s.deckType})` : '';
    return `<span class="seat-item">Seat ${s.seatNumber}${deck}</span>`;
  }).join('');

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Bus Ticket - ${bookingId}</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Segoe UI',Arial,sans-serif; background:#f0f0f0; padding:40px 20px; min-height:100vh; }
    .container { max-width:800px; margin:0 auto; }
    .ticket { background:#fff; border-radius:16px; box-shadow:0 8px 32px rgba(0,0,0,0.12); overflow:hidden; margin-bottom:24px; }
    .header { background:linear-gradient(135deg,#1a1a2e,#16213e); color:#fff; padding:28px 32px; display:flex; justify-content:space-between; align-items:center; }
    .header h1 { font-size:22px; font-weight:800; letter-spacing:1px; }
    .header p { font-size:12px; opacity:0.7; margin-top:4px; }
    .bid-label { font-size:10px; opacity:0.6; text-transform:uppercase; letter-spacing:1px; text-align:right; }
    .bid-value { font-size:20px; font-weight:800; color:#f97316; margin-top:4px; text-align:right; }
    .body { padding:28px 32px; }
    .route-box { background:#fff7ed; border:1px solid #fed7aa; border-radius:12px; padding:20px; margin-bottom:20px; text-align:center; }
    .cities { display:flex; justify-content:space-between; align-items:center; }
    .city { font-size:26px; font-weight:800; color:#1a1a2e; }
    .time { font-size:13px; color:#f97316; font-weight:600; margin-top:4px; }
    .arrow { font-size:28px; color:#d84e55; font-weight:700; }
    .date-row { margin-top:14px; padding-top:14px; border-top:1px dashed #fed7aa; font-size:13px; color:#6c757d; }
    .grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px; }
    .card { background:#f8f9fa; border-radius:10px; padding:16px; }
    .card-title { font-size:10px; text-transform:uppercase; color:#6c757d; font-weight:700; letter-spacing:1px; margin-bottom:10px; }
    .row { display:flex; justify-content:space-between; margin-bottom:6px; font-size:13px; }
    .lbl { color:#6c757d; }
    .val { font-weight:600; color:#1a1a2e; }
    .amount { color:#d84e55; font-size:18px; font-weight:800; }
    .seats-box { background:#f8f9fa; border-radius:10px; padding:16px; margin-bottom:20px; }
    .seat-item { background:#d84e55; color:#fff; padding:6px 14px; border-radius:6px; font-size:13px; font-weight:600; display:inline-block; margin:3px; }
    .passenger-box { background:#f8f9fa; border-radius:10px; padding:16px; margin-bottom:20px; }
    .warn { background:#fff3cd; border:1px solid #ffc107; border-radius:10px; padding:14px; font-size:12px; color:#856404; margin-bottom:20px; }
    .footer { background:#1a1a2e; padding:16px 32px; text-align:center; color:#fff; font-size:13px; }
    .footer span { color:#f97316; font-weight:700; }
    .actions { display:flex; gap:12px; justify-content:center; margin-top:20px; }
    .btn { padding:12px 32px; border:none; border-radius:10px; font-size:14px; font-weight:700; cursor:pointer; }
    .btn-primary { background:#d84e55; color:#fff; }
    .btn-secondary { background:#6c757d; color:#fff; }
    @media print { .actions { display:none; } body { background:#fff; padding:0; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="ticket">
      <div class="header">
        <div>
          <h1>🎫 E-TICKET</h1>
          <p>Raj Mudra Travels — Booking Confirmation</p>
        </div>
        <div>
          <div class="bid-label">BOOKING ID</div>
          <div class="bid-value">${bookingId}</div>
        </div>
      </div>
      <div class="body">
        <div class="route-box">
          <div class="cities">
            <div><div class="city">${busData.from}</div><div class="time">${busData.departureTime}</div></div>
            <div class="arrow">→</div>
            <div><div class="city">${busData.to}</div><div class="time">${busData.arrivalTime}</div></div>
          </div>
          <div class="date-row">📅 Travel Date: <strong>${busData.date}</strong></div>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-title">Bus Information</div>
            <div class="row"><span class="lbl">Bus Name</span><span class="val">${busData.busName}</span></div>
            <div class="row"><span class="lbl">Bus Number</span><span class="val">${busData.busNumber || 'N/A'}</span></div>
            <div class="row"><span class="lbl">Bus Type</span><span class="val">${busData.busType || 'N/A'}</span></div>
          </div>
          <div class="card">
            <div class="card-title">Payment Details</div>
            <div class="row"><span class="lbl">Total Amount</span><span class="val amount">₹${totalPrice}</span></div>
            <div class="row"><span class="lbl">Payment Mode</span><span class="val">${(paymentMethod || '').toUpperCase()}</span></div>
            <div class="row"><span class="lbl">Booking Date</span><span class="val">${new Date().toLocaleDateString('en-IN')}</span></div>
          </div>
        </div>

        <div class="seats-box">
          <div class="card-title">Seat Allocation</div>
          <div>${seatItems}</div>
          <div style="margin-top:10px;font-size:12px;color:#6c757d;">Total Seats: ${selectedSeats.length} | Price per Seat: ₹${busData.price || Math.round(totalPrice / (selectedSeats.length || 1))}</div>
        </div>

        <div class="passenger-box">
          <div class="card-title">Passenger Information</div>
          <div class="row"><span class="lbl">Full Name</span><span class="val">${passengerForm.name}</span></div>
          <div class="row"><span class="lbl">Email</span><span class="val">${passengerForm.email}</span></div>
          <div class="row"><span class="lbl">Phone</span><span class="val">${passengerForm.phone}</span></div>
          <div class="row"><span class="lbl">Age / Gender</span><span class="val">${passengerForm.age || 'N/A'} / ${passengerForm.gender || 'N/A'}</span></div>
        </div>

        <div class="warn">
          <strong>⚠ Important Instructions:</strong><br/>
          • Carry a valid government-issued photo ID &nbsp;|&nbsp;
          • Report at boarding point 30 mins before departure &nbsp;|&nbsp;
          • Show this ticket at boarding
        </div>
      </div>
      <div class="footer">Thank you for choosing <span>Raj Mudra Travels</span> 🚌</div>
    </div>

    <div class="actions">
      <button class="btn btn-primary" onclick="window.print()">🖨 Print Ticket</button>
      <button class="btn btn-secondary" onclick="window.close()">✕ Close</button>
    </div>
  </div>
</body>
</html>`;

  // Use Blob URL — works in all browsers, no popup blocker issues
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  // Try opening in new tab first
  const win = window.open(url, '_blank');
  
  // If popup blocked, fallback to direct download
  if (!win || win.closed || typeof win.closed === 'undefined') {
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${bookingId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};

export default downloadTicket;
