import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CardJumlah = ({ title, total, icon }) => {
  return (
    <Card>
      <div className="flex">
        <div>{icon}</div>
        <div>
          <CardHeader>
            <CardTitle className="capitalize">{title}</CardTitle>
          </CardHeader>
          <CardContent>{total?.toLocaleString() || 0}</CardContent>
        </div>
      </div>
    </Card>
  );
};

export default CardJumlah;
