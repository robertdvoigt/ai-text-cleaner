"use client";

import { useState, type ChangeEvent } from "react";

const transformations = ["Clear", "Shorter", "Professional", "Friendly"];

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [transformation, setTransformation] = useState("Clear");
  const [result, setResult] = useState("");
  const [isRewriting, setIsRewriting] = useState(false);

  function handleInputChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setInputText(event.target.value);
  }

  async function handleRewrite() {
    if (!inputText.trim()) {
      setResult("Please paste some text first.");
      return;
    }

    setIsRewriting(true);
    setResult("Rewriting...");

    try {
      const response = await fetch("/api/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: inputText,
          transformation,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setResult(data.error);
      } else {
        setResult(data.rewrittenText);
      }
    } catch {
      setResult("Something went wrong while rewriting the text.");
    } finally {
      setIsRewriting(false);
    }
  }

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            AI Text Cleaner
          </h1>
          <p className="text-lg leading-7 text-zinc-600 dark:text-zinc-400">
            Paste messy writing, pick a style, and rewrite it into clearer text.
          </p>
        </header>

        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Your text
          <textarea
            value={inputText}
            onChange={handleInputChange}
            rows={8}
            placeholder="Paste the text you want to clean up..."
            className="resize-y rounded-lg border border-zinc-300 bg-white p-3 text-base font-normal text-black outline-none placeholder:text-zinc-400 focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
          />
        </label>

        <fieldset className="flex flex-col gap-2 border-0 p-0">
          <legend className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Transformation
          </legend>
          <div className="flex flex-wrap gap-2">
            {transformations.map((name) => {
              const isSelected = transformation === name;

              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setTransformation(name)}
                  className={
                    isSelected
                      ? "rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                      : "rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  }
                >
                  {name}
                </button>
              );
            })}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={handleRewrite}
          disabled={isRewriting}
          className="h-12 rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-[#ccc]"
        >
          {isRewriting ? "Rewriting..." : "Rewrite"}
        </button>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Result
          </h2>
          <div className="min-h-32 whitespace-pre-wrap rounded-lg border border-zinc-300 bg-white p-3 text-base text-black dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50">
            {result || "Your rewritten text will appear here."}
          </div>
        </section>
      </main>
    </div>
  );
}
