"use client"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AppWindow, Bug, FileCode2 } from "lucide-react";
import { useUser } from "@clerk/nextjs";
export default function Page() {
  const { user } = useUser();



  return (
    <div className="flex flex-col w-full h-full gap-3 pt-3">
      <h1 className="font-poppins text-3xl font-medium ml-4">welcome, <span className="font-semibold">{user?.firstName}</span></h1>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row gap-2 h-52 bg-gray-50 p-2">
          <div className="flex flex-col gap-1">
            <div className="flex flex-row gap-1 bg-gray-500 w-full h-full">
              <Card>
                <CardHeader>
                  <FileCode2 size={24} />
                </CardHeader>
              </Card>
              <Card className="bg-gray-700">
                2
              </Card>
            </div>
          </div>

          <div className="grow">

          </div>
        </div>
        <div>
          2
        </div>
        <div>
          3
        </div>
      </div>
    </div>
  );
}
