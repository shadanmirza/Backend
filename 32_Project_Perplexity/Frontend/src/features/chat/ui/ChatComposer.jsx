import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

export default function ChatComposer({ value, onChange, onSubmit, loading }) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex items-end gap-3 border-t border-slate-800/80 bg-slate-950/80 p-4"
    >
      <Input
        id="chat-message"
        name="message"
        value={value}
        onChange={onChange}
        placeholder="Ask anything..."
        disabled={loading}
        className="mb-0"
      />
      <Button
        type="submit"
        loading={loading}
        disabled={!value.trim()}
        className="mb-0 h-12.5 shrink-0 px-5"
      >
        Send
      </Button>
    </form>
  );
}
