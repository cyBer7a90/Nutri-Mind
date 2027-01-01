import type {ReactNode} from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({children} : {children: ReactNode}) {
  return(
    <html>
      <head>
        <title>Nutri</title>
      </head>
        <body> 
          {children}
        </body>
    </html>
  )
}