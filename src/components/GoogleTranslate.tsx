"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
    interface Window {
        googleTranslateElementInit: () => void;
        google: any;
    }
}

export default function GoogleTranslate() {
    useEffect(() => {
        // PERF: Monkey-patch Node.removeChild to prevent Google Translate from crashing React
        // Google Translate injects <font> tags and modifies text nodes, which causes React's diffing
        // to fail when it tries to remove a node that has been moved or modified.
        const originalRemoveChild = Node.prototype.removeChild;
        Node.prototype.removeChild = function (this: Node, child: Node) {
            if (child.parentNode !== this) {
                if (process.env.NODE_ENV !== 'production') {
                    console.warn('[GoogleTranslate] Suppressed removeChild error.');
                }
                // Return child to match signature even if we don't remove it
                return child;
            }
            return originalRemoveChild.apply(this, arguments as any);
        } as any;

        const originalInsertBefore = Node.prototype.insertBefore;
        Node.prototype.insertBefore = function (this: Node, newNode: Node, referenceNode: Node | null) {
            if (referenceNode && referenceNode.parentNode !== this) {
                if (process.env.NODE_ENV !== 'production') {
                    console.warn('[GoogleTranslate] Suppressed insertBefore error.');
                }
                return newNode;
            }
            return originalInsertBefore.apply(this, arguments as any);
        } as any;

        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: "en",
                    layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                    autoDisplay: false,
                },
                "google_translate_element"
            );
        };
    }, []);

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <div id="google_translate_element" className="google-translate-container" />
            <Script
                src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
                strategy="afterInteractive"
            />
            <style jsx global>{`
        .goog-te-gadget-simple {
          background-color: rgba(0, 0, 0, 0.5) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          padding: 8px !important;
          border-radius: 8px !important;
          color: white !important;
        }
        .goog-te-gadget-simple span {
            color: white !important;
        }
        .goog-te-menu-value span {
            color: white !important;
            font-family: inherit !important;
        }
        .goog-te-gadget-icon {
            display: none !important;
        }
      `}</style>
        </div>
    );
}
