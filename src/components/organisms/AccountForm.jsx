import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Label from "../atoms/Label";
import Card from "../atoms/Card";
import Alert from "../atoms/Alert";
import authService from "../../services/authService";
import { updateProfileById } from "../../store/action/authActions";

function AccountForm({ userData, loading }) {
  const dispatch = useDispatch();
  const { loading: authLoading, error: authError } = useSelector(state => state.authReducers);
  // const {showInfo } = useSnackbar();
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    provinsi: "",
    kotaKabupaten: "",
    kecamatan: "",
    githubLink: "",
    avatar: "",
  });

  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        lastName: userData.profile?.lastName || "",
        email: userData.email || "",
        phoneNumber: userData.profile?.phoneNumber || "",
        address: userData.profile?.address || "",
        provinsi: userData.profile?.provinsi || "",
        kotaKabupaten: userData.profile?.kotaKabupaten || "",
        kecamatan: userData.profile?.kecamatan || "",
        githubLink: userData.profile?.githubLink || "",
        avatar: userData.profile?.avatar || "",
      });
    }
  }, [userData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // const isFormValid = Object.values(formData).every(value => value.trim() !== "");

  const handleSave = () => {
    const userId = authService.getUserIdFromToken();
    dispatch(updateProfileById(userId, formData));
  };

  const handleCancel = () => {
    // showInfo("Changes discarded.");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              placeholder="Enter your last name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
              placeholder="Enter your phone number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              placeholder="Enter your address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="provinsi">Provinsi</Label>
            <Input
              id="provinsi"
              value={formData.provinsi}
              onChange={(e) => handleInputChange("provinsi", e.target.value)}
              placeholder="Enter your provinsi"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="kotaKabupaten">Kota/Kabupaten</Label>
            <Input
              id="kotaKabupaten"
              value={formData.kotaKabupaten}
              onChange={(e) => handleInputChange("kotaKabupaten", e.target.value)}
              placeholder="Enter your kota/kabupaten"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="kecamatan">Kecamatan</Label>
            <Input
              id="kecamatan"
              value={formData.kecamatan}
              onChange={(e) => handleInputChange("kecamatan", e.target.value)}
              placeholder="Enter your kecamatan"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="githubLink">GitHub Link</Label>
            <Input
              id="githubLink"
              value={formData.githubLink}
              onChange={(e) => handleInputChange("githubLink", e.target.value)}
              placeholder="Enter your GitHub link"
            />
          </div>
        </div>

        {authError && (
          <Alert type="error" title="Error">
            {authError}
          </Alert>
        )}

        <div className="flex flex-row sm:flex-row gap-3 mt-4 space-x-4">
          <Button onClick={handleSave} disabled={authLoading} loading={authLoading} spinnerType={"spinner"} className="w-1/2">
            Save changes
          </Button>
          <Button variant="secondary" styleType="outline" onClick={handleCancel} className="w-1/2">
            Cancel
          </Button>
        </div>
      </Card>

      <Alert type="warning" title="Delete Account">
        <p className="text-sm text-gray-600 mb-4">
          Are you sure you want to delete your account?
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button variant="danger" size="medium">
          Delete Account
        </Button>
      </Alert>
    </div>
  );
}

export default AccountForm;
