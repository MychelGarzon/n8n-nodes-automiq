import {
	buildRecipientFields,
	buildTemplateMessage,
	buildTextMessage,
	moveBsuidToRecipient,
	resolveRecipient,
} from '../helpers';

const BSUID = 'US.13491208655302741918';

describe('buildRecipientFields', () => {
	it('uses the phone number by default', () => {
		expect(buildRecipientFields({ to: '+1 650 555 1234' })).toEqual({ to: '16505551234' });
	});

	it('uses only the BSUID in BSUID mode', () => {
		expect(buildRecipientFields({ recipientMode: 'bsuid', recipient: BSUID })).toEqual({
			recipient: BSUID,
		});
	});

	it('does not need a phone number in BSUID mode', () => {
		expect(buildRecipientFields({ recipientMode: 'bsuid', recipient: BSUID, to: '' })).toEqual({
			recipient: BSUID,
		});
	});

	it('sends both identifiers in both mode', () => {
		expect(
			buildRecipientFields({ recipientMode: 'both', to: '16505551234', recipient: BSUID }),
		).toEqual({ to: '16505551234', recipient: BSUID });
	});

	it('accepts enterprise BSUIDs', () => {
		const parent = 'US.ENT.11815799212886844830';
		expect(buildRecipientFields({ recipientMode: 'bsuid', recipient: parent })).toEqual({
			recipient: parent,
		});
	});

	it.each(['', '16505551234', 'US', 'US.', 'not a bsuid'])('rejects "%s" as a BSUID', (value) => {
		expect(() => buildRecipientFields({ recipientMode: 'bsuid', recipient: value })).toThrow(
			'is not a valid business-scoped user ID',
		);
	});

	it('asks for the phone number when the mode needs it', () => {
		expect(() => buildRecipientFields({ recipientMode: 'both', recipient: BSUID })).toThrow(
			'recipient phone number is empty',
		);
	});

	it('rejects an unknown mode', () => {
		expect(() => buildRecipientFields({ recipientMode: 'email', to: '16505551234' })).toThrow(
			'Unsupported recipient mode',
		);
	});
});

describe('message bodies with a BSUID recipient', () => {
	it('puts recipient and no to in a text message', () => {
		const body = buildTextMessage({ recipientMode: 'bsuid', recipient: BSUID, text: 'Hello' });

		expect(body).toMatchObject({ type: 'text', recipient: BSUID, text: { body: 'Hello' } });
		expect(body).not.toHaveProperty('to');
	});

	it('puts recipient and no to in a template message', () => {
		const body = buildTemplateMessage({
			recipientMode: 'bsuid',
			recipient: BSUID,
			template: 'welcome|en_US',
		});

		expect(body).toMatchObject({ type: 'template', recipient: BSUID });
		expect(body).not.toHaveProperty('to');
	});
});

describe('resolveRecipient', () => {
	it('returns to for a phone number', () => {
		expect(resolveRecipient('573001234567')).toEqual({ to: '573001234567' });
	});

	it('removes + and spaces from a phone number', () => {
		expect(resolveRecipient(' +57 300 123 4567 ')).toEqual({ to: '573001234567' });
	});

	it.each(['CO.1457017359205656', 'US.ENT.11815799212886844830'])(
		'returns only recipient for the BSUID %s',
		(value) => {
			expect(resolveRecipient(` ${value} `)).toEqual({ recipient: value });
		},
	);

	it.each([
		'co.1457017359205656',
		'not a number',
		'CO.',
		'CO.14570 17359',
		`CO.${'1'.repeat(129)}`,
	])('does not treat "%s" as a BSUID', (value) => {
		expect(() => resolveRecipient(value)).toThrow('is not a valid phone number');
	});

	it.each(['', '   '])('rejects the empty value "%s"', (value) => {
		expect(() => resolveRecipient(value)).toThrow('recipient phone number is empty');
	});
});

describe('moveBsuidToRecipient', () => {
	it('moves a BSUID from to into recipient', () => {
		expect(moveBsuidToRecipient({ to: 'CO.1457017359205656', type: 'text' })).toEqual({
			recipient: 'CO.1457017359205656',
			type: 'text',
		});
	});

	it.each([
		{ to: '+57 300 123 4567' },
		{ to: '573001234567', recipient: 'CO.1457017359205656' },
		{ to: 'CO.1457017359205656', recipient: 'CO.1' },
		{ status: 'read', message_id: 'wamid.IN' },
	])('leaves %j unchanged', (body) => {
		expect(moveBsuidToRecipient(body)).toBe(body);
	});
});
