import { nanoid } from 'nanoid';
import Url from '../models/Url.js';

// @desc    Create short URL
// @route   POST /api/urls/shorten
// @access  Private
export const shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;

  // Basic URL validation
  const urlPattern = new RegExp(
    '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
    'i'
  );

  if (!urlPattern.test(originalUrl)) {
    return res.status(400).json({ message: 'Invalid URL provided' });
  }

  try {
    const shortCode = nanoid(6);

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      createdBy: req.user._id,
    });

    res.status(201).json(newUrl);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all URLs for logged in user
// @route   GET /api/urls
// @access  Private
export const getUrls = async (req, res) => {
  try {
    const urls = await Url.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete URL
// @route   DELETE /api/urls/:code
// @access  Private
export const deleteUrl = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });

    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }

    if (url.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await url.deleteOne();
    res.json({ message: 'URL removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Redirect to original URL
// @route   GET /:code
// @access  Public
export const redirectUrl = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });

    if (url) {
      url.clicks += 1;
      await url.save();
      
      let redirectLink = url.originalUrl;
      if (!/^https?:\/\//i.test(redirectLink)) {
        redirectLink = 'http://' + redirectLink;
      }
      return res.redirect(redirectLink);
    } else {
      return res.status(404).json({ message: 'No URL found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
