import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    const accept = ["image/png", "image/jpeg"];
    if (accept.includes(file.mimetype)) {
      return cb(null, true);
    }
    cb(new Error("Invalid file type"), false);
  },
});

export default upload;
