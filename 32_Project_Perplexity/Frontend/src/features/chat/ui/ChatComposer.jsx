import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

export default function ChatComposer({ value, onChange, onSubmit, loading }) {
  return (
    <form
      onSubmit={onSubmit}
      className="pointer-events-auto mx-auto flex w-full max-w-4xl items-center gap-3 rounded-2xl border border-slate-700 bg-[#0b1220] p-3 shadow-2xl shadow-black/30 sm:gap-4 sm:p-4"
    >
      <Input
        id="chat-message"
        name="message"
        value={value}
        onChange={onChange}
        placeholder="Ask anything..."
        disabled={loading}
        className="-mb-2 w-2xl md:w-3xl sm:w-xs flex-1 rounded-xl border-slate-600 bg-slate-800 px-4 py-4 text-base text-slate-100 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-indigo-400"
      />
      <Button
        type="submit"
        loading={loading}
        disabled={!value.trim()}
        className="mb-0 h-13 shrink-0 px-5 text-white disabled:opacity-70"
      >
        Send
      </Button>
    </form>
  );
}
