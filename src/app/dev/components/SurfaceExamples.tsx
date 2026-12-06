"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@kit/Card";
import { AspectRatio } from "@kit/AspectRatio";
import { CardImage } from "@kit/CardImage";
import { Badge } from "@kit/Badge";
import {
  ItemGroup,
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
} from "@kit/Item";
import { Separator } from "@kit/Separator";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@kit/Empty";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@kit/Carousel";
import { ScrollArea } from "@kit/ScrollArea";
export function SurfaceExamples() {
  return (
    <div className="grid gap-theme-md">
      <Card>
        <CardHeader>
          <CardTitle>ساحل چابهار</CardTitle>
          <CardDescription>پیش‌نمایش سفر</CardDescription>
        </CardHeader>
        <CardContent>
          <AspectRatio ratio={2}>
            <CardImage
              fill
              sizes="(max-width: 576px) 90vw, 480px"
              src="/home/journey.webp"
              alt="مسیر سفر"
            />
          </AspectRatio>
        </CardContent>
        <CardFooter>
          <Badge>گردشگری</Badge>
        </CardFooter>
      </Card>
      <ItemGroup>
        <Item>
          <ItemContent>
            <ItemTitle>مبدأ سفر</ItemTitle>
            <ItemDescription>بندر چابهار</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
      <Separator />
      <Empty>
        <EmptyHeader>
          <EmptyTitle>سفری ثبت نشده است</EmptyTitle>
          <EmptyDescription>
            سفرهای ذخیره‌شده اینجا نمایش داده می‌شوند.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Carousel>
        <CarouselContent>
          <CarouselItem>ایستگاه اول</CarouselItem>
          <CarouselItem>ایستگاه دوم</CarouselItem>
        </CarouselContent>
        <div className="relative mx-auto h-12 w-1/2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
      <ScrollArea className="h-16">
        <p className="py-theme-xl">ابتدای مسیر</p>
        <p>انتهای مسیر</p>
      </ScrollArea>
    </div>
  );
}
