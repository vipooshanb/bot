import AmerckChatbot from "@/components/chatbot/AmerckChatbot";

export default function Home() {
  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-200 via-slate-100 to-blue-200 p-4 sm:p-6 md:p-8">
      <AmerckChatbot />
    </main>
  );
}
