import mongoose from 'mongoose';

const PlacementDriveSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  description: {
    type: String,
  }
}, {
  timestamps: true
});

const PlacementDrive = mongoose.model('PlacementDrive', PlacementDriveSchema);

export default PlacementDrive;
