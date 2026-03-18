# WexTimeline Demo

This file contains the implementation examples for the WexTimeline component.

```tsx
import { WexTimeline, WexBadge } from "@wex/components-react/data-display";
import { WexCard } from "@wex/components-react/layout";
import { CheckCircle, Clock, Package, Truck, MapPin, Calendar, Zap, User } from "lucide-react";

const orderEvents = [
  { status: "Order Placed", date: "January 10, 2026", description: "Your order has been confirmed", icon: Package },
  { status: "Processing", date: "January 10, 2026", description: "Order is being prepared", icon: Clock },
  { status: "Shipped", date: "January 11, 2026", description: "Package is on its way", icon: Truck },
  { status: "Delivered", date: "January 12, 2026", description: "Package delivered successfully", icon: CheckCircle },
];

const projectEvents = [
  { title: "Project Kickoff", date: "2024", description: "Initial planning and requirements gathering" },
  { title: "Design Phase", date: "2024", description: "UI/UX design and prototyping" },
  { title: "Development", date: "2025", description: "Core feature implementation" },
  { title: "Launch", date: "2026", description: "Public release and deployment" },
];

export default function WexTimelineDemo() {
  return (
    <>
      {/* OVERVIEW - DYNAMIC FROM DATA */}
      <WexTimeline aria-label="Order tracking timeline">
        {orderEvents.map((event, index) => (
          <WexTimeline.Event key={index}>
            <WexTimeline.Separator>
              <WexTimeline.Marker />
              <WexTimeline.Connector />
            </WexTimeline.Separator>
            <WexTimeline.Content>
              <div className="font-semibold text-foreground leading-[1rem]">{event.status}</div>
              <div className="text-sm text-muted-foreground">{event.date}</div>
              <div className="text-sm">{event.description}</div>
            </WexTimeline.Content>
          </WexTimeline.Event>
        ))}
      </WexTimeline>

      {/* RIGHT ALIGNMENT */}
      <WexTimeline align="right" aria-label="Right aligned timeline">
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">First Event</div>
            <div className="text-sm text-muted-foreground">Content on the left</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">Second Event</div>
            <div className="text-sm text-muted-foreground">Content on the left</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">Third Event</div>
            <div className="text-sm text-muted-foreground">Content on the left</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
      </WexTimeline>

      {/* ALTERNATE ALIGNMENT */}
      <WexTimeline align="alternate" aria-label="Alternate aligned timeline">
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">First Event</div>
            <div className="text-sm text-muted-foreground">Left side</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">Second Event</div>
            <div className="text-sm text-muted-foreground">Right side</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">Third Event</div>
            <div className="text-sm text-muted-foreground">Left side</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker />
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold leading-[1rem]">Fourth Event</div>
            <div className="text-sm text-muted-foreground">Right side</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
      </WexTimeline>

      {/* OPPOSITE CONTENT - ALTERNATE WITH DATES */}
      <WexTimeline align="alternate" aria-label="Project timeline with dates">
        {projectEvents.map((event, index) => (
          <WexTimeline.Event key={index}>
            <WexTimeline.Opposite>
              <span className="text-sm font-semibold text-foreground">{event.date}</span>
            </WexTimeline.Opposite>
            <WexTimeline.Separator>
              <WexTimeline.Marker>
                <Calendar className="h-4 w-4 text-foreground" />
              </WexTimeline.Marker>
              <WexTimeline.Connector />
            </WexTimeline.Separator>
            <WexTimeline.Content>
              <WexCard className="p-4">
                <div className="font-semibold">{event.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{event.description}</div>
              </WexCard>
            </WexTimeline.Content>
          </WexTimeline.Event>
        ))}
      </WexTimeline>

      {/* OPPOSITE CONTENT - LEFT ALIGNMENT */}
      <WexTimeline align="left" aria-label="Timeline with opposite content">
        <WexTimeline.Event>
          <WexTimeline.Opposite>
            <span className="text-sm text-muted-foreground">9:00 AM</span>
          </WexTimeline.Opposite>
          <WexTimeline.Separator>
            <WexTimeline.Marker>
              <User className="h-4 w-4 text-foreground" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold">Team Standup</div>
            <div className="text-sm text-muted-foreground">Daily sync meeting</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Opposite>
            <span className="text-sm text-muted-foreground">11:00 AM</span>
          </WexTimeline.Opposite>
          <WexTimeline.Separator>
            <WexTimeline.Marker className="border-warning">
              <Clock className="h-4 w-4 text-warning" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold">Design Review</div>
            <div className="text-sm text-muted-foreground">Review new mockups</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Opposite>
            <span className="text-sm text-muted-foreground">2:00 PM</span>
          </WexTimeline.Opposite>
          <WexTimeline.Separator>
            <WexTimeline.Marker className="border-success">
              <Zap className="h-4 w-4 text-success" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <div className="font-semibold">Sprint Planning</div>
            <div className="text-sm text-muted-foreground">Plan next sprint</div>
          </WexTimeline.Content>
        </WexTimeline.Event>
      </WexTimeline>

      {/* RICH CONTENT WITH CARDS AND BADGES */}
      <WexTimeline aria-label="Timeline with card content">
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker>
              <MapPin className="h-4 w-4 text-foreground" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <WexCard className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Location Update</span>
                <WexBadge intent="info">New</WexBadge>
              </div>
              <p className="text-sm text-muted-foreground">
                Package arrived at distribution center in New York, NY.
              </p>
              <div className="mt-2 text-xs text-muted-foreground">
                January 12, 2026 at 3:45 PM
              </div>
            </WexCard>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker>
              <Truck className="h-4 w-4 text-foreground" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <WexCard className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Out for Delivery</span>
                <WexBadge intent="secondary">In Transit</WexBadge>
              </div>
              <p className="text-sm text-muted-foreground">
                Your package is on the delivery vehicle and will arrive today.
              </p>
              <div className="mt-2 text-xs text-muted-foreground">
                January 12, 2026 at 8:30 AM
              </div>
            </WexCard>
          </WexTimeline.Content>
        </WexTimeline.Event>
        <WexTimeline.Event>
          <WexTimeline.Separator>
            <WexTimeline.Marker className="border-primary bg-primary/10">
              <CheckCircle className="h-4 w-4 text-primary" />
            </WexTimeline.Marker>
            <WexTimeline.Connector />
          </WexTimeline.Separator>
          <WexTimeline.Content>
            <WexCard className="p-4 border-primary/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Delivered</span>
                <WexBadge intent="success">Complete</WexBadge>
              </div>
              <p className="text-sm text-muted-foreground">
                Package was delivered and signed for by J. Smith.
              </p>
              <div className="mt-2 text-xs text-muted-foreground">
                January 12, 2026 at 2:15 PM
              </div>
            </WexCard>
          </WexTimeline.Content>
        </WexTimeline.Event>
      </WexTimeline>
    </>
  );
}
```
