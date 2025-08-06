import InfoBar from "@/Components/InfoBar";
import "./globals.css";
import TechBar from "@/Components/TechBar";

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html dir="ltr" lang="fa">
      <body className="overflow-hidden">
        <div className="flex justify-between max-w-screen-md lg:max-w-screen-lg
            xl:max-w-screen-xl xxl:max-w-screen-xxl mx-auto">
               <div className="h-screen flex-1 hidden lg:flex mr-4 xl:mr-8">
                            <div className="lg:min-w-[300px]">
              <InfoBar />
            </div>
            <div className="lg:min-w-[350px]">
              <TechBar/>
            </div>
          </div>
          <div className="lg:min-w-[650px] overflow-y-auto scrollbar-hide border-x-[1px] border-gray-100 flex-1 h-screen">  
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
