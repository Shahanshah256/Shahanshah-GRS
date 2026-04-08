// const mongoose = require("mongoose");
// const complainttypeSchema = mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//   },
//   { timestamps: true },
// );
// module.exports = mongoose.model("Complainttype", complainttypeSchema);

const mongoose = require("mongoose");

const complainttypeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true, // ✅ duplicate avoid
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Complainttype", complainttypeSchema);
