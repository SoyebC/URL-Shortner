import { URLSchema } from "../model/url.model.js";
import { nanoid } from "nanoid";
export const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(404).render("home", { error: "URL is required" });
    }
    const shortid = nanoid(7);
    await URLSchema.create({
      shortId: shortid,
      redirectUrl: url,
      visitHistory: [],
    });
    const shorturlId = `${req.protocol}://${req.get("host")}/api/v1/${shortid}`;
    return res.status(201).render("home", { shorturlId });
  } catch (error) {
    console.error(error);
    return res.status(500).render("home", { error: "Failed to shorten URL" });
  }
};

export const getUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const urldoc = await URLSchema.findOneAndReplace(
      { shortId },
      { $push: { visitHistory: { timestamp: Date.now() } } },
    );
    if (!urldoc) {
      return res.status(404).render("home", { error: "Short URL not found" });
    }
    return res.redirect(urldoc.redirectUrl);
  } catch (error) {
    console.error(error);
    return res.status(500).render("home", { error: "Something went wrong" });
  }
};
