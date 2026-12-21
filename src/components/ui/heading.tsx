import { cn } from "cn";
import type { ComponentProps } from "react";

export type HeadingProps = ComponentProps<"div"> & {};
export type HeadingTitleProps = ComponentProps<"h1"> & {};
export type HeadingDescriptionProps = ComponentProps<"p"> & {};

export function Heading({ className, ...props }: HeadingProps) {
    return <div className={cn(className, "flex flex-col gap-2")} {...props} />;
}

export function HeadingTitle({ className, ...props }: HeadingTitleProps) {
    return (
        <h1
            className={cn(className, "font-heading leading-none font-medium")}
            {...props}
        />
    );
}

export function HeadingDescription({
    className,
    ...props
}: HeadingDescriptionProps) {
    return (
        <p
            className={cn(
                "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
                className
            )}
            {...props}
        />
    );
}
