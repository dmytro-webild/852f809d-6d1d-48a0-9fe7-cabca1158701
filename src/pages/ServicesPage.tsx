import Media from "@/components/kit/Media";

export default function ServicesPage() {
  const salonInsideImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396660-lghouffi.jpg";

  return (
    <div className="min-h-screen bg-deep text-white pt-24 pb-16 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        <Media
          src={salonInsideImg}
          alt="Inside of Hair Finale salon"
          className="w-full h-auto max-h-[85vh] object-cover"
        />
      </div>
    </div>
  );
}
