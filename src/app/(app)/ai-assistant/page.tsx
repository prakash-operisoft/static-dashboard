"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Sparkles, Lightbulb, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        language === "de"
          ? `Hallo ${user?.firstName}! Ich bin Ihr KI-Energieassistent. Ich kann Ihnen bei Fragen zu Ihrem Energieverbrauch, Marktpreisen, Kostenoptimierung und mehr helfen. Was möchten Sie wissen?`
          : `Hello ${user?.firstName}! I'm your AI energy assistant. I can help you with questions about your energy consumption, market prices, cost optimization, and more. What would you like to know?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions =
    language === "de"
      ? [
          "Wie war mein Verbrauch letzte Woche?",
          "Wann sind die Strompreise am niedrigsten?",
          "Wie kann ich Energiekosten sparen?",
          "Zeige mir eine Verbrauchsprognose",
        ]
      : [
          "How was my consumption last week?",
          "When are electricity prices lowest?",
          "How can I save on energy costs?",
          "Show me a consumption forecast",
        ];

  const mockResponses: Record<string, { de: string; en: string }> = {
    verbrauch: {
      de: "Basierend auf Ihren Daten lag Ihr Gesamtverbrauch letzte Woche bei ca. 285.670 kWh. Das ist etwa 5% mehr als in der Vorwoche. Der höchste Verbrauch war am Mittwoch zwischen 10:00 und 14:00 Uhr. Ich empfehle, energieintensive Prozesse in die Nachtstunden zu verlagern, wenn die Preise niedriger sind.",
      en: "Based on your data, your total consumption last week was approximately 285,670 kWh. That's about 5% more than the previous week. The highest consumption was on Wednesday between 10:00 AM and 2:00 PM. I recommend shifting energy-intensive processes to nighttime hours when prices are lower.",
    },
    preise: {
      de: "Die EPEX SPOT Preise sind typischerweise am niedrigsten zwischen 02:00 und 06:00 Uhr morgens, mit Durchschnittspreisen von etwa 45-60 €/MWh. Die Spitzenpreise treten meist zwischen 17:00 und 21:00 Uhr auf, oft über 140 €/MWh. Aktuell liegt der Preis bei 98,50 €/MWh.",
      en: "EPEX SPOT prices are typically lowest between 2:00 AM and 6:00 AM, with average prices around €45-60/MWh. Peak prices usually occur between 5:00 PM and 9:00 PM, often exceeding €140/MWh. Currently, the price is at €98.50/MWh.",
    },
    sparen: {
      de: "Hier sind meine Top-Empfehlungen zur Kosteneinsparung:\n\n1. **Lastverschiebung**: Verlagern Sie energieintensive Prozesse in Niedrigpreiszeiten (nachts)\n2. **Preisalarme nutzen**: Setzen Sie Alarme für günstige Preise unter 50 €/MWh\n3. **Verbrauchsoptimierung**: Ihr Standort München zeigt 15% höheren Verbrauch als vergleichbare Anlagen\n4. **Budget-Monitoring**: Sie haben noch 5% Budget-Puffer für diesen Monat\n\nMöchten Sie Details zu einer dieser Empfehlungen?",
      en: "Here are my top recommendations for cost savings:\n\n1. **Load Shifting**: Move energy-intensive processes to low-price periods (nighttime)\n2. **Use Price Alerts**: Set alerts for favorable prices below €50/MWh\n3. **Consumption Optimization**: Your Munich location shows 15% higher consumption than comparable facilities\n4. **Budget Monitoring**: You still have 5% budget buffer for this month\n\nWould you like details on any of these recommendations?",
    },
    prognose: {
      de: "Basierend auf historischen Daten und aktuellen Trends prognostiziere ich für den nächsten Monat:\n\n📊 **Verbrauchsprognose**: ~290.000 kWh (+1,5% vs. aktueller Monat)\n💰 **Kostenprognose**: ~43.500 € (bei aktuellen Marktpreisen)\n📈 **Trend**: Leicht steigend aufgrund saisonaler Faktoren\n\nDie Prognose berücksichtigt Ihre historischen Verbrauchsmuster und erwartete Marktpreisentwicklungen.",
      en: "Based on historical data and current trends, I forecast for next month:\n\n📊 **Consumption Forecast**: ~290,000 kWh (+1.5% vs. current month)\n💰 **Cost Forecast**: ~€43,500 (at current market prices)\n📈 **Trend**: Slightly increasing due to seasonal factors\n\nThe forecast considers your historical consumption patterns and expected market price developments.",
    },
    default: {
      de: "Das ist eine interessante Frage! Basierend auf Ihren Energiedaten kann ich Ihnen folgende Informationen geben:\n\nIhr aktueller Verbrauch liegt im normalen Bereich. Die Marktpreise sind heute moderat. Wenn Sie spezifischere Informationen benötigen, fragen Sie mich gerne nach:\n- Verbrauchsanalysen\n- Preisprognosen\n- Optimierungsempfehlungen\n- Budget-Status",
      en: "That's an interesting question! Based on your energy data, I can provide the following information:\n\nYour current consumption is within normal range. Market prices are moderate today. If you need more specific information, feel free to ask me about:\n- Consumption analysis\n- Price forecasts\n- Optimization recommendations\n- Budget status",
    },
  };

  const getResponse = (question: string): string => {
    const q = question.toLowerCase();
    if (q.includes("verbrauch") || q.includes("consumption") || q.includes("woche") || q.includes("week")) {
      return mockResponses.verbrauch[language];
    }
    if (q.includes("preis") || q.includes("price") || q.includes("niedrig") || q.includes("lowest")) {
      return mockResponses.preise[language];
    }
    if (q.includes("spar") || q.includes("save") || q.includes("kosten") || q.includes("cost")) {
      return mockResponses.sparen[language];
    }
    if (q.includes("prognose") || q.includes("forecast") || q.includes("vorhersage")) {
      return mockResponses.prognose[language];
    }
    return mockResponses.default[language];
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getResponse(input),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("aiAssistant")}</h1>
        <p className="text-slate-500">
          {language === "de"
            ? "Fragen Sie mich alles über Ihre Energiedaten"
            : "Ask me anything about your energy data"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Chat Area */}
        <div className="lg:col-span-3">
          <Card className="flex h-[600px] flex-col">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-green-600" />
                {language === "de" ? "Energie-Assistent" : "Energy Assistant"}
                <Sparkles className="h-4 w-4 text-yellow-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100">
                        <Bot className="h-4 w-4 text-green-600" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === "user"
                          ? "bg-green-600 text-white"
                          : "bg-slate-100"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                      <p
                        className={`mt-1 text-xs ${
                          message.role === "user"
                            ? "text-green-200"
                            : "text-slate-400"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString(
                          language === "de" ? "de-DE" : "en-US",
                          { hour: "2-digit", minute: "2-digit" }
                        )}
                      </p>
                    </div>
                    {message.role === "user" && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200">
                        <User className="h-4 w-4 text-slate-600" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <Bot className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="rounded-lg bg-slate-100 p-3">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0.1s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0.2s]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      language === "de"
                        ? "Stellen Sie eine Frage..."
                        : "Ask a question..."
                    }
                    className="min-h-[44px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                  />
                  <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                {language === "de" ? "Vorschläge" : "Suggestions"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left text-xs"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-green-500" />
                {language === "de" ? "Schnellinfos" : "Quick Stats"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {language === "de" ? "Aktueller Preis" : "Current Price"}
                </span>
                <span className="font-medium">€98.50/MWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {language === "de" ? "Heute Verbrauch" : "Today's Usage"}
                </span>
                <span className="font-medium">12,450 kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {language === "de" ? "Budget Status" : "Budget Status"}
                </span>
                <span className="font-medium text-green-600">95%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
