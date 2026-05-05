/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import macLaptop from '../../images/home/mac-laptop.jpg'
import watchLogo from '../../images/icons/watch-series5-logo.png'
import appleCardLogo from '../../images/icons/apple-card-logo.png'
import appleTvLogo from '../../images/icons/apple-tv-logo.png'
import servantLogo from '../../images/icons/servant-logo.png'
import newIpadLogo from '../../images/icons/new-ipad-logo.png'

export default function Body() {
  return (
    <div>
      

	<div className="outer-wrapper"> 
		<section className="main-highlight-wrapper">
			<div className="internal-wrapper"> 
				<div className="model">
					16-inch model
				</div>

				<div className="product-title">
					MacBook Pro
				</div>

				<div className="brief-description">
					The best for the brightest.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="#">Learn more</a></li>
						<li><a href="#">Buy</a></li>
					</ul> 
				</div>

				<div className="main-image-wrapper">
					<img src={macLaptop} alt="mac laptop"/>
				</div>

			</div>
		</section> 

		<section className="second-hightlight-wrapper">
			<div className="internal-wrapper">
				<div className="title-wraper">
					iPhone 11 Pro 
				</div> 

				<div className="description-wrapper">
					Pro cameras. Pro display. Pro performance.
				</div>

				<div className="price-wrapper">
					From $24.95/mo. or $599 with trade‑in.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>
		</section>

		<section className="third-highlight-wrapper">
			<div className="internal-wrapper">
				<div className="title-wraper">
					iPhone 11 
				</div> 
				<div className="description-wrapper">
					Just the right amount of everything.
				</div>
				<div className="price-wrapper">
					From $16.62/mo. or $399 with trade‑in.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>
		</section>

		<section className="fourth-heghlight-wrapper">
			<div className="left-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={watchLogo} alt="watch series 5 logo"/>
					</div>
				</div>
				<div className="description-wraper">
					With the new Always-On Retina display.<br/>
					You've never seen a watch like this.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>
			<div className="right-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={appleCardLogo} alt="apple card logo"/>
					</div>
				</div>
				<div className="description-wraper">
					Get 3% Daily Cash on purchases from Apple using Apple Card.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="#">Learn more</a></li>
						<li><a href="#">Buy</a></li>
					</ul> 
				</div>
			</div>	
		</section>
		<section className="fifth-heghlight-wrapper"> 
			<div className="left-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={appleTvLogo} alt="apple tv logo"/>
					</div>
				</div>

				<div className="tvshow-logo-wraper">
					<img src={servantLogo} alt="servant logo"/>
				</div>

				<div className="watch-more-wrapper">
					<a href="#">Watch the trailer</a>
				</div>
			</div>
			<div className="right-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						AirPods Pro
					</div>
				</div>

				<div className="description-wraper">
					Magic like you've never heard.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>	
		</section>
		<section className="sixth-heghlight-wrapper"> 
			<div className="left-side-wrapper">
				<div className="model">
					16-inch model
				</div>

				<div className="product-title-small">
					MacBook Pro
				</div>

				<div className="description-wraper">
					The best for the brightest.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>
			<div className="right-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={newIpadLogo} alt="new ipad logo"/>
					</div>
				</div>

				<div className="description-wraper">
					Like a computer. Unlike any computer.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="/learn-more">Learn more</a></li>
						<li><a href="/buy">Buy</a></li>
					</ul> 
				</div>
			</div>	
		</section>

    </div>
    </div>
  )
}