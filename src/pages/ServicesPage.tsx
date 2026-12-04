import Media from "@/components/kit/Media";

export default function ServicesPage() {
  const salonInsideImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396660-lghouffi.jpg";

  return (
    <div className="min-h-screen bg-deep pt-20 flex flex-col justify-center items-center">
      <div
        id="salon-interior"
        data-webild-section="SalonInterior"
        data-webild-section-id="SalonInterior-1"
        data-section="salon-interior"
        className="w-full h-[calc(100vh-5rem)] min-h-[500px] relative overflow-hidden"
      >
        <Media
          src={salonInsideImg}
          alt="Inside of Hair Finale salon"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}
