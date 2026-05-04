import accountImg from "../../assets/account.webp";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShoppingAddress, ShoppingOrders } from "./layout";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const AccountPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get initial tab from URL state or default to "orders"
  const [activeTab, setActiveTab] = useState(location.state?.tab || "orders");

  useEffect(() => {
    // Update tab when URL state changes
    if (location.state?.tab && location.state.tab !== activeTab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state, activeTab]);

  // Handle tab change and update URL state
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    // Navigate with state to maintain tab selection
    navigate(".", { state: { tab: newTab }, replace: true });
  };

  return (
    <div className="flex flex-col">
      <div className="relative h-[250px] w-full overflow-hidden">
        <img
          src={accountImg}
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-8 py-8">
        <div className="flex flex-col rounded-lg border bg-background p-6 shadow-sm">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="address">Address</TabsTrigger>
            </TabsList>
            <TabsContent value="orders">
              <ShoppingOrders />
            </TabsContent>
            <TabsContent value="address">
              <ShoppingAddress />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
