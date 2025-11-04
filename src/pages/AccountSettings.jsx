import { useState, useEffect, useRef } from "react";
import ProfileUpload from "../components/organisms/ProfileUpload";
import AccountForm from "../components/organisms/AccountForm";
import authService from "../services/authService";

const Index = () => {
  const didFetch = useRef(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {

      if (didFetch.current) return; // mencegah fetch ulang
      didFetch.current = true;

      try {
        const userId = authService.getUserIdFromToken();
        if (userId) {
          const data = await authService.getUserById(userId);
          setUserData(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="space-y-8 p-6 max-w-6xl mx-auto">
      <ProfileUpload userData={userData} />
      <AccountForm userData={userData} loading={loading} />
    </div>
  );
};

export default Index;
