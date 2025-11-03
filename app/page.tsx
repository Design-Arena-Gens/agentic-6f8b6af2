"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  Search,
  Settings,
  HelpCircle,
  Inbox,
  Star,
  Send,
  File,
  Trash2,
  Users,
  Plus,
  ChevronLeft,
  ChevronRight,
  Archive,
  AlertCircle,
  Clock,
  Pencil,
  X,
  Paperclip,
  Image as ImageIcon,
  Link2,
  Smile,
} from "lucide-react";

interface Email {
  id: number;
  from: string;
  fromEmail: string;
  subject: string;
  body: string;
  timestamp: Date;
  read: boolean;
  starred: boolean;
  category: "inbox" | "sent" | "drafts" | "trash" | "spam";
  labels: string[];
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("inbox");
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [composeDraft, setComposeDraft] = useState({
    to: "",
    subject: "",
    body: "",
  });

  useEffect(() => {
    const storedEmails = localStorage.getItem("emails");
    if (storedEmails) {
      const parsed = JSON.parse(storedEmails);
      setEmails(
        parsed.map((e: any) => ({
          ...e,
          timestamp: new Date(e.timestamp),
        }))
      );
    } else {
      const initialEmails: Email[] = [
        {
          id: 1,
          from: "Welcome Team",
          fromEmail: "welcome@emailclient.com",
          subject: "Welcome to Your New Email Client!",
          body: "Thank you for using our free, self-hosted email client. This is a fully functional email system that runs entirely in your browser with local storage. No third-party services, no costs, complete privacy!\n\nFeatures:\n• Compose and send emails\n• Organize with folders and labels\n• Search functionality\n• Star important messages\n• Draft saving\n• Beautiful Gmail-like interface\n\nAll your emails are stored locally in your browser. Start composing your first email using the 'Compose' button!",
          timestamp: new Date(),
          read: false,
          starred: false,
          category: "inbox",
          labels: ["welcome"],
        },
        {
          id: 2,
          from: "System Administrator",
          fromEmail: "admin@emailclient.com",
          subject: "Getting Started Guide",
          body: "Here's how to make the most of your email client:\n\n1. Compose emails using the red 'Compose' button\n2. Organize emails into folders (Inbox, Sent, Drafts, Trash)\n3. Star important emails for quick access\n4. Search through all your emails instantly\n5. All data is stored locally - your privacy is guaranteed\n\nThis client simulates a full email experience without needing any external servers or paid services. Perfect for learning, testing, or private communication needs.",
          timestamp: new Date(Date.now() - 3600000),
          read: false,
          starred: true,
          category: "inbox",
          labels: ["important"],
        },
        {
          id: 3,
          from: "Feature Highlights",
          fromEmail: "features@emailclient.com",
          subject: "All Features Available",
          body: "Your email client includes:\n\n✓ Unlimited email storage (limited by browser storage)\n✓ Fast search across all emails\n✓ Categories: Inbox, Starred, Sent, Drafts, Trash, Spam\n✓ Email composition with formatting\n✓ Attachment support (simulated)\n✓ Responsive design\n✓ No tracking, no ads, no cost\n✓ Works offline\n✓ Export/import capability\n\nEverything runs in your browser with no backend needed!",
          timestamp: new Date(Date.now() - 7200000),
          read: false,
          starred: false,
          category: "inbox",
          labels: [],
        },
      ];
      setEmails(initialEmails);
      localStorage.setItem("emails", JSON.stringify(initialEmails));
    }
  }, []);

  useEffect(() => {
    if (emails.length > 0) {
      localStorage.setItem("emails", JSON.stringify(emails));
    }
  }, [emails]);

  const filteredEmails = emails.filter((email) => {
    const matchesCategory =
      selectedCategory === "starred"
        ? email.starred
        : email.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.body.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCompose = () => {
    setComposeOpen(true);
  };

  const handleSendEmail = () => {
    if (!composeDraft.to || !composeDraft.subject) {
      alert("Please fill in recipient and subject");
      return;
    }

    const newEmail: Email = {
      id: Date.now(),
      from: "Me",
      fromEmail: "me@emailclient.com",
      subject: composeDraft.subject,
      body: composeDraft.body,
      timestamp: new Date(),
      read: true,
      starred: false,
      category: "sent",
      labels: [],
    };

    setEmails([newEmail, ...emails]);
    setComposeDraft({ to: "", subject: "", body: "" });
    setComposeOpen(false);
  };

  const handleSaveDraft = () => {
    const newDraft: Email = {
      id: Date.now(),
      from: "Me",
      fromEmail: "me@emailclient.com",
      subject: composeDraft.subject || "(No subject)",
      body: composeDraft.body,
      timestamp: new Date(),
      read: true,
      starred: false,
      category: "drafts",
      labels: [],
    };

    setEmails([newDraft, ...emails]);
    setComposeDraft({ to: "", subject: "", body: "" });
    setComposeOpen(false);
  };

  const toggleStar = (id: number) => {
    setEmails(
      emails.map((email) =>
        email.id === id ? { ...email, starred: !email.starred } : email
      )
    );
  };

  const markAsRead = (id: number) => {
    setEmails(
      emails.map((email) => (email.id === id ? { ...email, read: true } : email))
    );
  };

  const deleteEmail = (id: number) => {
    const email = emails.find((e) => e.id === id);
    if (email?.category === "trash") {
      setEmails(emails.filter((e) => e.id !== id));
      setSelectedEmail(null);
    } else {
      setEmails(
        emails.map((e) => (e.id === id ? { ...e, category: "trash" } : e))
      );
      setSelectedEmail(null);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = diff / (1000 * 60 * 60);

    if (hours < 24) {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
    } else if (hours < 168) {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  const categories = [
    { id: "inbox", name: "Inbox", icon: Inbox, count: emails.filter((e) => e.category === "inbox").length },
    { id: "starred", name: "Starred", icon: Star, count: emails.filter((e) => e.starred).length },
    { id: "sent", name: "Sent", icon: Send, count: emails.filter((e) => e.category === "sent").length },
    { id: "drafts", name: "Drafts", icon: File, count: emails.filter((e) => e.category === "drafts").length },
    { id: "trash", name: "Trash", icon: Trash2, count: emails.filter((e) => e.category === "trash").length },
    { id: "spam", name: "Spam", icon: AlertCircle, count: emails.filter((e) => e.category === "spam").length },
  ];

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-16"
        } border-r border-gray-200 flex flex-col transition-all duration-300`}
      >
        <div className="p-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-full">
            <Menu size={20} />
          </button>
          {sidebarOpen && (
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Settings size={18} />
              </button>
            </div>
          )}
        </div>

        <div className="px-3 mb-4">
          <button
            onClick={handleCompose}
            className={`${
              sidebarOpen ? "w-full justify-start px-6" : "w-12 h-12 justify-center"
            } bg-blue-500 hover:bg-blue-600 text-white rounded-full py-3 flex items-center gap-3 shadow-md transition-all`}
          >
            <Pencil size={20} />
            {sidebarOpen && <span className="font-medium">Compose</span>}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-100 transition-colors ${
                selectedCategory === category.id ? "bg-blue-50 border-r-4 border-blue-500" : ""
              }`}
            >
              <category.icon size={20} className={selectedCategory === category.id ? "text-blue-500" : "text-gray-600"} />
              {sidebarOpen && (
                <>
                  <span className={`flex-1 text-left ${selectedCategory === category.id ? "font-semibold" : ""}`}>
                    {category.name}
                  </span>
                  {category.count > 0 && <span className="text-sm text-gray-500">{category.count}</span>}
                </>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 p-4 flex items-center gap-4">
          <div className="flex-1 flex items-center bg-gray-100 rounded-lg px-4 py-2">
            <Search size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search mail"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none px-3"
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <HelpCircle size={20} />
          </button>
        </div>

        {/* Email List & Preview */}
        <div className="flex-1 flex overflow-hidden">
          {/* Email List */}
          <div className={`${selectedEmail ? "w-1/3" : "flex-1"} border-r border-gray-200 overflow-y-auto`}>
            <div className="p-2 border-b border-gray-200 flex items-center justify-between">
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Archive size={18} />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <AlertCircle size={18} />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>1-{filteredEmails.length} of {filteredEmails.length}</span>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronLeft size={18} />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {filteredEmails.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-gray-400">
                <Inbox size={48} className="mb-4" />
                <p>No emails found</p>
              </div>
            ) : (
              filteredEmails.map((email) => (
                <div
                  key={email.id}
                  onClick={() => {
                    setSelectedEmail(email);
                    markAsRead(email.id);
                  }}
                  className={`border-b border-gray-100 p-4 hover:shadow-md cursor-pointer transition-all ${
                    !email.read ? "bg-blue-50" : "bg-white"
                  } ${selectedEmail?.id === email.id ? "shadow-md" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStar(email.id);
                      }}
                      className="mt-1"
                    >
                      <Star
                        size={18}
                        className={email.starred ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-medium ${!email.read ? "font-bold" : ""}`}>{email.from}</span>
                        <span className="text-xs text-gray-500">{formatTime(email.timestamp)}</span>
                      </div>
                      <div className={`text-sm ${!email.read ? "font-semibold" : ""} truncate`}>{email.subject}</div>
                      <div className="text-sm text-gray-600 truncate mt-1">{email.body}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Email Preview */}
          {selectedEmail && (
            <div className="flex-1 flex flex-col bg-white">
              <div className="border-b border-gray-200 p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded" onClick={() => setSelectedEmail(null)}>
                    <X size={20} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Archive size={20} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <AlertCircle size={20} />
                  </button>
                  <button
                    className="p-2 hover:bg-gray-100 rounded"
                    onClick={() => deleteEmail(selectedEmail.id)}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Clock size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <h1 className="text-2xl font-normal mb-6">{selectedEmail.subject}</h1>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-medium">
                    {getInitials(selectedEmail.from)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{selectedEmail.from}</div>
                        <div className="text-sm text-gray-600">&lt;{selectedEmail.fromEmail}&gt;</div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedEmail.timestamp.toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">{selectedEmail.body}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {composeOpen && (
        <div className="fixed bottom-0 right-8 w-[500px] shadow-2xl rounded-t-lg bg-white z-50">
          <div className="bg-gray-800 text-white px-4 py-3 rounded-t-lg flex items-center justify-between">
            <span className="font-medium">New Message</span>
            <button onClick={() => setComposeOpen(false)} className="hover:bg-gray-700 p-1 rounded">
              <X size={20} />
            </button>
          </div>
          <div className="p-4 space-y-3">
            <input
              type="email"
              placeholder="To"
              value={composeDraft.to}
              onChange={(e) => setComposeDraft({ ...composeDraft, to: e.target.value })}
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Subject"
              value={composeDraft.subject}
              onChange={(e) => setComposeDraft({ ...composeDraft, subject: e.target.value })}
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-blue-500"
            />
            <textarea
              placeholder="Compose email..."
              value={composeDraft.body}
              onChange={(e) => setComposeDraft({ ...composeDraft, body: e.target.value })}
              className="w-full min-h-[200px] py-2 outline-none resize-none"
            />
          </div>
          <div className="p-4 flex items-center justify-between border-t border-gray-200">
            <div className="flex gap-2">
              <button
                onClick={handleSendEmail}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium"
              >
                Send
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <Paperclip size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <ImageIcon size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <Link2 size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <Smile size={20} />
              </button>
            </div>
            <button onClick={handleSaveDraft} className="p-2 hover:bg-gray-100 rounded">
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
