import { model, Schema } from "mongoose";
// import { IBeach } from "./beach.types.ts";
// ToDo - Error with export/import IBeach - to fix later
// <IBeach>
const beachSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  location: {
    type: {
      type: String,
      enum: ["Point"], // Initially, we are going to start with just Point
    },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (coords: number[]) => coords.length === 2,
        message: "Coordinates must be an array of [longitude, latitude]",
      },
    },
  },
});

// index for geolocation
beachSchema.index({ location: "2dsphere" });

// <IBeach>
export const BeachModel = model("Beach", beachSchema);
