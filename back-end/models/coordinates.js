const mongoose = require("mongoose");

const coordinateSchema = new mongoose.Schema(
  {
    node_id: {
      type: Number,
      required: true,
      unique: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    osm_node_id: {
      type: Number,
    },
    volrpt: {
      type: Number,
    },
  },
  { collection: "NODES" },
);

coordinateSchema.index({ location: "2dsphere" });

const Coordinate = mongoose.model("Coordinate", coordinateSchema);

module.exports = Coordinate;
