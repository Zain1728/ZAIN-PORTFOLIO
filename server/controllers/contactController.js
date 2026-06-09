import Contact from '../models/Contact.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_FIELD_LENGTH = 200;

export const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      res.status(400);
      throw new Error('All fields are required.');
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email.trim())) {
      res.status(400);
      throw new Error('Please provide a valid email address.');
    }

    // Validate field lengths
    if (name.trim().length > MAX_FIELD_LENGTH || subject.trim().length > MAX_FIELD_LENGTH) {
      res.status(400);
      throw new Error(`Name and subject must be under ${MAX_FIELD_LENGTH} characters.`);
    }

    if (message.trim().length > MAX_MESSAGE_LENGTH) {
      res.status(400);
      throw new Error(`Message must be under ${MAX_MESSAGE_LENGTH} characters.`);
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    next(error);
  }
};
