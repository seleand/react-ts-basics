import {FC, PropsWithChildren} from "react";

type ImageType = {image: {src: string; alt: string}};
type HeaderProps = PropsWithChildren<ImageType>;

const Header: FC<HeaderProps> = ({ image, children }) => {
    return (
        <header>
            <img src={image.src} alt={image.alt} />
            {children}
        </header>
    );
}

export default Header;
