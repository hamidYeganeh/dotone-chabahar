"use client";
import { Alert, AlertTitle, AlertDescription } from "@kit/Alert";
import { Spinner } from "@kit/Spinner";
import { Skeleton } from "@kit/Skeleton";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@kit/Accordion";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@kit/Collapsible";
import { Toaster, toast } from "@kit/Toast";
import { ButtonGroup } from "@kit/ButtonGroup";
import { Button } from "@kit/Button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@kit/Sheet";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@kit/AlertDialog";
function showToast() {
  toast.add({ title: "مسیر ذخیره شد" });
}
export function FeedbackExamples() {
  return (
    <div className="grid gap-theme-md">
      <Alert>
        <AlertTitle>اطلاعیه سفر</AlertTitle>
        <AlertDescription>مبدأ را روی نقشه انتخاب کنید.</AlertDescription>
      </Alert>
      <div className="flex items-center gap-theme-sm">
        <Spinner aria-label="در حال بارگذاری" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Accordion>
        <AccordionItem value="fare">
          <AccordionTrigger>هزینه سفر</AccordionTrigger>
          <AccordionContent>
            هزینه پس از انتخاب مقصد محاسبه می‌شود.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Collapsible>
        <CollapsibleTrigger>جزئیات مسیر</CollapsibleTrigger>
        <CollapsibleContent>چابهار تا کنارک</CollapsibleContent>
      </Collapsible>
      <Toaster>
        <ButtonGroup>
          <Button onClick={showToast}>نمایش پیام</Button>
          <Sheet>
            <SheetTrigger render={<Button variant="outlined" />}>
              جزئیات
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>مشخصات سفر</SheetTitle>
                <SheetDescription>سفر گردشگری چابهار</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </ButtonGroup>
      </Toaster>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outlined" />}>
          درخواست تأیید
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>تغییر مسیر؟</AlertDialogTitle>
            <AlertDialogDescription>
              مسیر انتخابی به‌روزرسانی می‌شود.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>انصراف</AlertDialogCancel>
            <AlertDialogAction>تأیید</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
