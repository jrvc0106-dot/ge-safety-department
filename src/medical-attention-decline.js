export const MEDICAL_DECLINE = 'Decline Medical Attention';
export const MEDICAL_DECLINE_MODE = 'decline-medical-attention';
export const MEDICAL_DECLINE_STATEMENT = 'I was offered the medical attention described above and voluntarily decline it at this time.';

export function isMedicalAttentionDecline(report) {
  return report.incident_type === 'custom' && report.report_number?.startsWith('DMA-');
}

export function medicalAttentionDeclineFields({ projectName, dateTime, esc }) {
  return `<div class="incident-card">
    <div class="incident-grid">
      <label>Project / Jobsite<input value="${esc(projectName)}" readonly></label>
      <label>Offer Date / Time<input type="datetime-local" name="incident_at" value="${esc(dateTime)}" required></label>
      <label class="wide">Exact Location<input name="exact_location" maxlength="160" required></label>
      <label class="wide">What Happened<textarea name="what_happened" rows="2" maxlength="600" required></textarea></label>
      <label class="wide">Medical Attention Offered<textarea name="medical_treatment_custom" rows="2" maxlength="400" required></textarea></label>
    </div>
    <div class="incident-photo-actions">
      <label class="incident-photo-button">Take Person's Photo<input type="file" name="camera_evidence" accept="image/*" capture="environment"></label>
      <label class="incident-photo-button">Upload Person's Photo<input type="file" name="evidence" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"></label>
    </div>
    <div class="incident-checks"><label><input name="decline_confirmed" type="checkbox" required> ${MEDICAL_DECLINE_STATEMENT}</label></div>
  </div>
  <div class="incident-submit"><button type="submit" class="incident-complete">Finalize Decline Report</button></div>`;
}

export function medicalAttentionDeclinePayload(data, approvals) {
  const location = String(data.get('exact_location') || '').trim();
  const description = String(data.get('what_happened') || '').trim();
  const offer = String(data.get('medical_treatment_custom') || '').trim();
  const employeeName = approvals.employee?.name.trim();
  const safetyName = approvals.safety?.name.trim();
  const offeredAt = new Date(data.get('incident_at') || '');

  if (!location || !description || !offer || !Number.isFinite(offeredAt.getTime())) {
    throw new Error('Enter the date and time, location, what happened, and medical attention offered.');
  }
  if (data.get('decline_confirmed') !== 'on' || !employeeName || !approvals.employee.strokes?.length) {
    throw new Error('Ask the person to confirm the statement and enter their name and digital signature.');
  }

  if (!safetyName || !approvals.safety.strokes?.length) {
    throw new Error('Enter the Safety representative’s name and digital signature.');
  }

  return {
    incident_type: 'custom',
    incident_type_custom: MEDICAL_DECLINE,
    severity: 'low',
    incident_at: offeredAt.toISOString(),
    exact_location: location,
    employee_name: employeeName,
    what_happened: description,
    medical_treatment: offer,
    employee_statement: MEDICAL_DECLINE_STATEMENT,
    approvals: {
      employee: { ...approvals.employee, name: employeeName },
      safety: { ...approvals.safety, name: safetyName },
    },
  };
}
