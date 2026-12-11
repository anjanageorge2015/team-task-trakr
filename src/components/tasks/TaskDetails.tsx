import { Task } from "@/types/task";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Calendar, User, MapPin, FileText, Edit, ExternalLink } from "lucide-react";
import { TaskStatusBadge } from "./TaskStatusBadge";
import { TaskAttachments } from "./TaskAttachments";

const mapsBrowserKey = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];

interface TaskDetailsProps {
  task: Task;
  onClose: () => void;
  onEdit: () => void;
  isAdmin: boolean;
}

export function TaskDetails({ task, onClose, onEdit, isAdmin }: TaskDetailsProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto max-h-[85vh] overflow-y-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            Task Details - {task.scsId}
            <TaskStatusBadge status={task.status} />
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Task
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close task details">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">SCS ID</div>
            <div className="font-medium">{task.scsId}</div>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Vendor Call ID</div>
            <div className="font-medium">{task.vendorCallId}</div>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Vendor</div>
            <div>{task.vendor}</div>
          </div>
          {isAdmin && (
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">Amount</div>
              <div className="font-medium">₹{task.amount.toFixed(2)}</div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <User className="h-4 w-4" />
              Customer Information
            </div>
            <div className="font-medium">{task.customerName}</div>
            {task.customerAddress && (
              <div className="text-sm text-muted-foreground flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                {task.customerAddress}
              </div>
            )}
            {task.customerAddress?.trim() && (
              <div className="space-y-2 pt-2">
                {mapsBrowserKey ? (
                  <iframe
                    title={`Map for ${task.customerAddress}`}
                    src={`https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsBrowserKey)}&q=${encodeURIComponent(task.customerAddress.trim())}&language=en&region=IN&solution_id=gmp_git_agentskills_v1`}
                    className="w-full min-h-[240px] aspect-video rounded-md border"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    frameBorder="0"
                  />
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-muted p-3">
                    <span className="text-sm text-muted-foreground">Map preview is unavailable right now.</span>
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(task.customerAddress.trim())}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Open in Google Maps
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Call Description
            </div>
            <div className="text-sm">{task.callDescription}</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Call Date
              </div>
              <div>{new Date(task.callDate).toLocaleDateString()}</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">Assigned To</div>
              <div>{task.assignedTo || 'Unassigned'}</div>
            </div>
          </div>

          {task.remarks && (
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">Remarks</div>
              <div className="text-sm bg-muted p-3 rounded">{task.remarks}</div>
            </div>
          )}

          {task.scsRemarks && (
            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">SCS Remarks</div>
              <div className="text-sm bg-muted p-3 rounded">{task.scsRemarks}</div>
            </div>
          )}

          <div className="pt-4 border-t">
            <TaskAttachments taskId={task.id} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Created</div>
              <div className="text-xs">{new Date(task.createdAt).toLocaleString()}</div>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">Last Updated</div>
              <div className="text-xs">{new Date(task.updatedAt).toLocaleString()}</div>
            </div>
          </div>
        </div>
      </CardContent>

    </Card>
  );
}